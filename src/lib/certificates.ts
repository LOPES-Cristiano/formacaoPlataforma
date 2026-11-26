import { CHALLENGES_BANK, type ChallengeItem } from "./challenges-bank";
import { TRACKS, type TrackSlug } from "./track-meta";

export interface CertificateRecord {
  codigo: string;
  trilha_slug: TrackSlug;
  nome_aluno: string;
  nota_pct: number;
  acertos: number;
  total_questoes: number;
  carga_horaria: number;
  data_emissao: string;
}

export const TRACK_HOURS: Record<TrackSlug, number> = {
  introducao: 12,
  "git-github": 12,
  "http-apis": 12,
  "spring-boot": 40,
  "react-nextjs": 40,
  java: 45,
  js: 40,
  "html-css": 8,
  "css-avancado": 24,
  web: 15,
  mysql: 24,
  postgresql: 26,
  oracle: 26,
  "linux-terminal": 12,
  devops: 14,
  seguranca: 18,
  "system-design": 12,
};

export const EXAM_MIN_PASS_PCT = 70;
export const EXAM_DURATION_SECONDS = 15 * 60;
export const LOCAL_CERTS_KEY = "formacao_certificates_v1";

const TRACK_CODE_PREFIX: Record<TrackSlug, string> = {
  introducao: "INTRO",
  "git-github": "GIT",
  "http-apis": "HTTP",
  "spring-boot": "SPRING",
  "react-nextjs": "REACT",
  java: "JAVA",
  js: "JS",
  "html-css": "HTML",
  "css-avancado": "CSSADV",
  web: "WEB",
  mysql: "MYSQL",
  postgresql: "PGSQL",
  oracle: "ORACLE",
  "linux-terminal": "LINUX",
  devops: "DEVOPS",
  seguranca: "APPSEC",
  "system-design": "SYSDES",
};

const RELATED_TRACKS: Record<TrackSlug, TrackSlug[]> = {
  introducao: ["html-css", "js", "java", "web", "linux-terminal"],
  "git-github": ["devops", "linux-terminal", "java", "js", "http-apis"],
  "http-apis": ["web", "spring-boot", "seguranca", "js", "java"],
  "spring-boot": ["java", "postgresql", "http-apis", "seguranca", "system-design"],
  "react-nextjs": ["web", "js", "html-css", "http-apis", "seguranca"],
  java: ["spring-boot", "system-design", "postgresql", "mysql", "devops", "seguranca", "js"],
  js: ["web", "system-design", "html-css", "postgresql", "seguranca", "devops"],
  "html-css": ["css-avancado", "web", "js", "seguranca"],
  "css-avancado": ["html-css", "web", "react-nextjs", "js"],
  web: ["js", "html-css", "system-design", "seguranca", "devops"],
  mysql: ["postgresql", "oracle", "system-design", "java", "js"],
  postgresql: ["mysql", "oracle", "system-design", "java", "devops"],
  oracle: ["postgresql", "mysql", "system-design", "java", "linux-terminal"],
  "linux-terminal": ["devops", "system-design", "seguranca", "postgresql", "js"],
  devops: ["system-design", "linux-terminal", "postgresql", "seguranca", "java"],
  seguranca: ["system-design", "web", "devops", "linux-terminal", "js"],
  "system-design": ["devops", "postgresql", "java", "js", "seguranca"],
};

const DIFFICULTY_WEIGHT: Record<ChallengeItem["difficulty"], number> = {
  facil: 1,
  medio: 2,
  dificil: 3,
  especialista: 4,
};

export function isValidTrackSlug(slug: string): slug is TrackSlug {
  return TRACKS.some((t) => t.slug === slug);
}

export function getTrackTitle(trackSlug: TrackSlug): string {
  return TRACKS.find((t) => t.slug === trackSlug)?.title ?? trackSlug;
}

/**
 * Monta uma prova determinística de proficiência para a trilha informada.
 * Prioriza questões da própria trilha (balanceando dificuldades) e, se houver menos
 * que `count`, complementa deterministicamente com trilhas relacionadas.
 */
export function buildProficiencyExam(
  trackSlug: TrackSlug,
  count = 10
): ChallengeItem[] {
  const safeCount = Math.max(1, count);
  const selected: ChallengeItem[] = [];
  const seen = new Set<string>();

  const sortDeterministically = (items: ChallengeItem[]) =>
    [...items].sort((a, b) => {
      const diffDelta =
        DIFFICULTY_WEIGHT[a.difficulty] - DIFFICULTY_WEIGHT[b.difficulty];
      if (diffDelta !== 0) return diffDelta;
      return a.id.localeCompare(b.id);
    });

  const appendFromTrack = (slug: TrackSlug) => {
    const candidates = sortDeterministically(
      CHALLENGES_BANK.filter((item) => item.track === slug && !seen.has(item.id))
    );
    for (const item of candidates) {
      if (selected.length >= safeCount) break;
      seen.add(item.id);
      selected.push(item);
    }
  };

  // 1) Questões da própria trilha
  appendFromTrack(trackSlug);

  // 2) Complemento determinístico por trilhas relacionadas
  if (selected.length < safeCount) {
    for (const related of RELATED_TRACKS[trackSlug] ?? []) {
      if (selected.length >= safeCount) break;
      appendFromTrack(related);
    }
  }

  // 3) Fallback geral caso ainda falte alguma questão
  if (selected.length < safeCount) {
    const remaining = sortDeterministically(
      CHALLENGES_BANK.filter((item) => !seen.has(item.id))
    );
    for (const item of remaining) {
      if (selected.length >= safeCount) break;
      seen.add(item.id);
      selected.push(item);
    }
  }

  return selected;
}

/**
 * Gera um código verificável único no formato `FDEV-JAVA-8X4K2M`.
 */
export function generateCertificateCode(trackSlug: TrackSlug): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const prefix = TRACK_CODE_PREFIX[trackSlug] ?? "DEV";
  const length = 6;
  let token = "";

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < length; i++) {
      token += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < length; i++) {
      token += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }

  return `FDEV-${prefix}-${token}`;
}

/**
 * Monta a URL oficial do LinkedIn para adicionar o certificado ao perfil.
 */
export function buildLinkedInCertUrl(
  cert: CertificateRecord,
  origin: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const trackTitle = getTrackTitle(cert.trilha_slug);
  const parsedDate = new Date(cert.data_emissao);
  const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: `Certificado de Autoridade — ${trackTitle}`,
    organizationName: "Formação Dev",
    issueYear: String(validDate.getFullYear()),
    issueMonth: String(validDate.getMonth() + 1),
    certUrl: `${cleanOrigin}/certificado/${encodeURIComponent(cert.codigo)}`,
    certId: cert.codigo,
  });

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function getLocalCertificates(): CertificateRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_CERTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CertificateRecord =>
        Boolean(item) &&
        typeof item.codigo === "string" &&
        typeof item.trilha_slug === "string" &&
        typeof item.nome_aluno === "string"
    );
  } catch {
    return [];
  }
}

export function saveLocalCertificate(cert: CertificateRecord): void {
  if (typeof window === "undefined") return;
  try {
    const current = getLocalCertificates();
    const filtered = current.filter(
      (item) =>
        item.codigo.toUpperCase() !== cert.codigo.toUpperCase() &&
        item.trilha_slug !== cert.trilha_slug
    );
    const updated = [cert, ...filtered];
    window.localStorage.setItem(LOCAL_CERTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignora falhas de quota/privacidade no localStorage
  }
}

export function findLocalCertificateByCode(code: string): CertificateRecord | null {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  const list = getLocalCertificates();
  return list.find((item) => item.codigo.trim().toUpperCase() === normalized) ?? null;
}
