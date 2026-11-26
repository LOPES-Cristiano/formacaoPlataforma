import type { TrackBenchSpec } from "./types";
import { INTRODUCAO_BENCH } from "./introducao-scene";
import { GIT_GITHUB_BENCH } from "./git-github-scene";
import { HTTP_APIS_BENCH } from "./http-apis-scene";
import { JAVA_BENCH } from "./java-scene";
import { JS_BENCH } from "./js-scene";
import { HTML_CSS_BENCH } from "./html-css-scene";
import { CSS_AVANCADO_BENCH } from "./css-avancado-scene";
import { WEB_BENCH } from "./web-scene";
import { REACT_NEXTJS_BENCH } from "./react-nextjs-scene";
import { SPRING_BOOT_BENCH } from "./spring-boot-scene";
import { MYSQL_BENCH } from "./mysql-scene";
import { POSTGRESQL_BENCH } from "./postgresql-scene";
import { ORACLE_BENCH } from "./oracle-scene";
import { LINUX_TERMINAL_BENCH } from "./linux-terminal-scene";
import { DEVOPS_BENCH } from "./devops-scene";
import { SEGURANCA_BENCH } from "./seguranca-scene";
import { SYSTEM_DESIGN_BENCH } from "./system-design-scene";

export * from "./types";

export const TRACK_BENCHES: Record<string, TrackBenchSpec> = {
  introducao: INTRODUCAO_BENCH,
  "git-github": GIT_GITHUB_BENCH,
  "http-apis": HTTP_APIS_BENCH,
  java: JAVA_BENCH,
  js: JS_BENCH,
  "html-css": HTML_CSS_BENCH,
  "css-avancado": CSS_AVANCADO_BENCH,
  web: WEB_BENCH,
  "react-nextjs": REACT_NEXTJS_BENCH,
  "spring-boot": SPRING_BOOT_BENCH,
  mysql: MYSQL_BENCH,
  postgresql: POSTGRESQL_BENCH,
  oracle: ORACLE_BENCH,
  "linux-terminal": LINUX_TERMINAL_BENCH,
  devops: DEVOPS_BENCH,
  seguranca: SEGURANCA_BENCH,
  "system-design": SYSTEM_DESIGN_BENCH,
};

export function getTrackBench(slug: string): TrackBenchSpec | undefined {
  return TRACK_BENCHES[slug];
}
