import fs from "node:fs";
import path from "node:path";
import {
  TRACKS,
  type ExerciseData,
  type ExerciseSections,
  type ExerciseSummary,
  type TrackLanguage,
  type TrackMeta,
  type TrackSlug,
} from "./track-meta";
import {
  TRACK_OVERVIEWS,
  TRACK_TOPICS,
  getExercisePracticalContext,
  getTopicForExercise,
  type ExercisePracticalContext,
  type TrackOverview,
  type TrackTopic,
} from "./track-curriculum";
import { getExerciseGuide, type ExerciseGuide } from "./exercise-guides";
import { getConceptsForExercise, type ExerciseConcept } from "./exercise-concepts";
import { buildContextualQuiz } from "./quiz-bank";

export {
  TRACKS,
  TRACK_OVERVIEWS,
  TRACK_TOPICS,
  type ExerciseConcept,
  type ExerciseData,
  type ExerciseGuide,
  type ExercisePracticalContext,
  type ExerciseSections,
  type ExerciseSummary,
  type TrackLanguage,
  type TrackMeta,
  type TrackOverview,
  type TrackSlug,
  type TrackTopic,
};

function getRepoRoot(): string {
  return path.join(process.cwd(), "trilhas");
}

export function getTrack(slug: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.slug === slug);
}

export function getTrackExercises(slug: string): ExerciseSummary[] {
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
      const num = Number.parseInt(d.name.replace(/\D/g, ""), 10) || 1;
      return {
        slug: d.name,
        number: num,
        title,
        topic: getTopicForExercise(track.slug, num),
        practicalContext: getExercisePracticalContext(track.slug, num),
      };
    });
}

function loadFixtures(exDir: string): Record<string, string> | undefined {
  const fixturesDir = path.join(exDir, "fixtures");
  if (!fs.existsSync(fixturesDir)) return undefined;

  const result: Record<string, string> = {};

  function walk(dir: string, prefix: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(fullPath, rel);
      } else if (entry.name === "_modes.json") {
        result.__modes__ = fs.readFileSync(fullPath, "utf-8");
      } else {
        result[rel] = fs.readFileSync(fullPath, "utf-8");
      }
    }
  }

  walk(fixturesDir, "");
  return Object.keys(result).length > 0 ? result : undefined;
}

function extractReadmeData(readme: string): {
  steps: string[];
  expectedOutput?: string;
  sections: ExerciseSections;
} {
  const lines = readme.replace(/\r\n/g, "\n").split("\n");
  const steps: string[] = [];
  let expectedOutput: string | undefined;

  type SectionKey = "objective" | "concept" | "instructions" | "hint" | "expected" | null;
  let currentSection: SectionKey = null;
  const buckets: Record<Exclude<SectionKey, null>, string[]> = {
    objective: [],
    concept: [],
    instructions: [],
    hint: [],
    expected: [],
  };

  let inExpectedCodeFence = false;
  let capturedExpectedOutput = false;
  const expectedCodeLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (trimmed.startsWith("# ") && !currentSection) {
      continue;
    }

    if (trimmed.startsWith("## ")) {
      const lower = trimmed.toLowerCase();
      if (lower.includes("objetivo")) {
        currentSection = "objective";
      } else if (lower.includes("conceito") || lower.includes("aprenda")) {
        currentSection = "concept";
      } else if (lower.includes("o que fazer") || lower.includes("instru")) {
        currentSection = "instructions";
      } else if (lower.includes("dica")) {
        currentSection = "hint";
      } else if (lower.includes("resultado esperado") || lower.includes("saída esperada")) {
        currentSection = "expected";
      } else {
        currentSection = null;
      }
      continue;
    }

    if (currentSection) {
      buckets[currentSection].push(raw);
    }

    if (currentSection === "instructions") {
      const numbered = trimmed.match(/^\d+\.\s+(.*)$/);
      const bulleted = trimmed.match(/^-\s+(.*)$/);
      const stepText = (numbered?.[1] ?? bulleted?.[1] ?? "").replace(/`/g, "").trim();
      if (stepText) {
        steps.push(stepText);
      }
    }

    if (currentSection === "expected" && !capturedExpectedOutput) {
      if (trimmed.startsWith("```")) {
        if (!inExpectedCodeFence) {
          inExpectedCodeFence = true;
        } else {
          inExpectedCodeFence = false;
          capturedExpectedOutput = true;
          const joined = expectedCodeLines.join("\n").trim();
          if (joined) {
            expectedOutput = joined;
          }
        }
      } else if (inExpectedCodeFence) {
        expectedCodeLines.push(raw);
      }
    }
  }

  return {
    steps,
    expectedOutput,
    sections: {
      objective: buckets.objective.join("\n").trim(),
      concept: buckets.concept.join("\n").trim(),
      instructions: buckets.instructions.join("\n").trim(),
      hint: buckets.hint.join("\n").trim(),
      expected: buckets.expected.join("\n").trim(),
    },
  };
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
  let language: TrackLanguage = track.language;

  if (
    track.slug === "introducao" ||
    track.slug === "git-github" ||
    track.slug === "http-apis"
  ) {
    starterCode = "";
    language = "interactive";
  } else if (track.slug === "java" || track.slug === "spring-boot") {
    const file = path.join(exDir, `Exercicio${padded}.java`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
    language = "java";
  } else if (track.slug === "js") {
    const file = path.join(exDir, `exercicio${padded}.js`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  } else if (
    track.slug === "mysql" ||
    track.slug === "postgresql" ||
    track.slug === "oracle"
  ) {
    const sqlFile = path.join(exDir, `exercicio${padded}.sql`);
    starterCode = fs.existsSync(sqlFile) ? fs.readFileSync(sqlFile, "utf-8") : "";
    language = "sql";
  } else if (
    track.slug === "linux-terminal" ||
    track.slug === "devops" ||
    track.slug === "seguranca" ||
    track.slug === "system-design"
  ) {
    const shFile = path.join(exDir, `exercicio${padded}.sh`);
    const jsFile = path.join(exDir, `exercicio${padded}.js`);
    if (fs.existsSync(shFile)) {
      starterCode = fs.readFileSync(shFile, "utf-8");
      language = "bash";
    } else if (fs.existsSync(jsFile)) {
      starterCode = fs.readFileSync(jsFile, "utf-8");
      language = "javascript";
    }
  } else {
    const htmlFile = path.join(exDir, "index.html");
    const cssFile = path.join(exDir, "style.css");
    const jsFile = path.join(exDir, "script.js");
    starterCode = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, "utf-8") : "";
    starterCss = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf-8") : undefined;
    starterJs = fs.existsSync(jsFile) ? fs.readFileSync(jsFile, "utf-8") : undefined;
  }

  const fixtures = loadFixtures(exDir);
  const { steps, expectedOutput, sections } = extractReadmeData(readme);
  const guide = getExerciseGuide(track.slug, num);
  const concepts = getConceptsForExercise(
    track.slug,
    num,
    title,
    readme,
    guide ? `${guide.conceptTitle}\n${guide.howItWorks}` : sections.concept
  );

  return {
    slug: exSlug,
    number: num,
    title,
    topic: getTopicForExercise(track.slug, num),
    practicalContext: getExercisePracticalContext(track.slug, num),
    guide,
    concepts,
    sections,
    readme,
    steps,
    expectedOutput,
    language,
    fixtures,
    starterCode: starterCode.replace(/^\uFEFF/, ""),
    starterCss: starterCss?.replace(/^\uFEFF/, ""),
    starterJs: starterJs?.replace(/^\uFEFF/, ""),
    quiz: buildContextualQuiz(track.slug, title, readme, num),
  };
}
