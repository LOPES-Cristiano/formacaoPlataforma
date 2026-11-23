import fs from "node:fs";
import path from "node:path";
import { TRACKS, type ExerciseData, type TrackMeta, type TrackSlug } from "./track-meta";
import { buildContextualQuiz } from "./quiz-bank";

export { TRACKS, type ExerciseData, type TrackMeta, type TrackSlug };

function getRepoRoot(): string {
  return path.join(process.cwd(), "trilhas");
}

export function getTrack(slug: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.slug === slug);
}

export function getTrackExercises(slug: string): { slug: string; title: string }[] {
  const track = getTrack(slug);
  if (!track) return [];

  const baseDir = path.join(getRepoRoot(), track.folder, track.exercisesDir);
  if (!fs.existsSync(baseDir)) return [];

  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("ex"))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((d) => {
      const readmePath = path.join(baseDir, d.name, "README.md");
      let title = d.name.toUpperCase();
      if (fs.existsSync(readmePath)) {
        const firstLine = fs.readFileSync(readmePath, "utf-8").split("\n")[0] ?? "";
        title = firstLine.replace(/^#\s*/, "").trim() || title;
      }
      return { slug: d.name, title };
    });
}

export function getExerciseDetail(trackSlug: string, exSlug: string): ExerciseData | null {
  const track = getTrack(trackSlug);
  if (!track) return null;

  const exDir = path.join(getRepoRoot(), track.folder, track.exercisesDir, exSlug);
  if (!fs.existsSync(exDir)) return null;

  const readmePath = path.join(exDir, "README.md");
  const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf-8") : "";
  const firstLine = readme.split("\n")[0] ?? exSlug;
  const title = firstLine.replace(/^#\s*/, "").trim();
  const num = Number.parseInt(exSlug.replace(/\D/g, ""), 10) || 1;
  const padded = String(num).padStart(2, "0");

  let starterCode = "";
  let starterCss: string | undefined;
  let starterJs: string | undefined;

  if (track.slug === "java") {
    const file = path.join(exDir, `Exercicio${padded}.java`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  } else if (track.slug === "js") {
    const file = path.join(exDir, `exercicio${padded}.js`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  } else {
    const htmlFile = path.join(exDir, "index.html");
    const cssFile = path.join(exDir, "style.css");
    const jsFile = path.join(exDir, "script.js");
    starterCode = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, "utf-8") : "";
    starterCss = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf-8") : undefined;
    starterJs = fs.existsSync(jsFile) ? fs.readFileSync(jsFile, "utf-8") : undefined;
  }

  return {
    slug: exSlug,
    number: num,
    title,
    readme,
    starterCode,
    starterCss,
    starterJs,
    quiz: buildContextualQuiz(track.slug, title, readme, num),
  };
}
