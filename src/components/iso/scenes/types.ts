/**
 * Contratos compartilhados para as Bancadas Isométricas Didáticas das 17 trilhas.
 * Cada trilha possui uma `TrackBenchSpec` com 1 passo físico animado por módulo (`TRACK_TOPICS[slug]`),
 * conectando objetos 3D sólidos (Stack, Heap, Tabelas, Containers, Árvores DOM, etc.) ao código real.
 */
import type { Scene } from "../kit/scene";

export {
  BENCH,
  BOUNCY,
  BZ,
  H,
  LIVE_FIT,
  SOFT,
  W,
  makeScene,
  sinkTo,
  type CalloutDef,
  type CalloutTone,
  type DotMatrixCfg,
  type Group,
  type Key,
  type PartDef,
  type PartTone,
  type Pose,
  type PoseIn,
  type Scene,
  type SpringCfg,
  type WireDef,
} from "../kit/scene";

export {
  combinePresets,
  createCardReaderPreset,
  createCertificatePreset,
  createCoinStackPreset,
  createDatabasePreset,
  createPalletBoxesPreset,
  createServerRackPreset,
  createTerminalPreset,
  createTruckPreset,
  type IsometricPreset,
  type PresetBaseOptions,
} from "../kit/presets";

export interface TrackBenchStep {
  /** ID exato do tópico em `TRACK_TOPICS[slug]` (ex: "primitivos-fundamentos") */
  topicId: string;
  /** Rótulo curto na régua inferior (máx ~14 chars, ex: "Primitivos", "Wrappers", "POO") */
  tag: string;
  /** Título didático claro do passo */
  title: string;
  /** Explicação estruturada do que está acontecendo fisicamente na bancada */
  text: string;
  /** Dica "Repare na bancada" ou pegadinha clássica revelada pela animação */
  note: string;
  /** Lista enxuta (2 a 3 itens) do que entrou ("+") ou se transformou ("~") na cena */
  changes: Array<["+" | "~", string]>;
  /** Exemplo curto opcional (2 a 5 linhas) ligando a cena ao código real */
  code?: string;
}

export interface TrackBenchSpec {
  /** Slug da trilha (ex: "java", "js", "spring-boot") */
  slug: string;
  /** Nome da bancada temática (ex: "Bancada JVM · Stack, Heap & Streams") */
  benchTitle: string;
  /** Subtítulo curto contextualizando a máquina/estúdio isométrico */
  benchSubtitle: string;
  /** Cena isométrica cujo `poses.length === steps.length` */
  scene: Scene;
  /** Passos ordenados (1 por módulo de `TRACK_TOPICS[slug]`) */
  steps: TrackBenchStep[];
  /** Mapa opcional partId -> índice do passo ao clicar numa peça 3D */
  partToStep?: Record<string, number>;
}
