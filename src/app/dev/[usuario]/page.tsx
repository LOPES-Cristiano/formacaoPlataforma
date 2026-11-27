"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ExternalLink,
  Flame,
  FolderGit2,
  Github,
  Globe,
  Share2,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserX,
} from "lucide-react";
import { Avatar, Skeleton, toast } from "lopes-ui";
import { TRACKS } from "@/lib/track-meta";
import {
  TRACK_TOTALS,
  computeStudyStreak,
  getLevelInfo,
  type StudyStreakInfo,
} from "@/lib/gamification";
import { usePlatform } from "@/context/PlatformContext";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import { IsoTower } from "@/components/iso/IsoTower";
import s from "@/components/iso/IsoHome.module.css";

interface PortfolioPerfil {
  id: string;
  github_usuario: string | null;
  nome_completo: string | null;
  avatar_url: string | null;
  xp: number;
}

interface PortfolioProgressRow {
  trilha_slug: string;
  exercicio_slug: string;
  situacao: string;
  data_conclusao?: string | null;
}

interface PortfolioCertificado {
  id?: string;
  codigo: string;
  trilha_slug: string;
  nome_aluno: string;
  nota_pct: number;
  acertos?: number;
  total_questoes?: number;
  carga_horaria?: number;
  data_emissao: string;
}

interface PortfolioProjeto {
  id?: string;
  trilha_slug: string;
  missao_id?: string;
  titulo: string;
  repo_url: string;
  demo_url?: string | null;
  resumo?: string | null;
  data_entrega?: string;
}

interface PortfolioPayload {
  perfil: PortfolioPerfil;
  progresso: PortfolioProgressRow[];
  certificados: PortfolioCertificado[];
  projetos: PortfolioProjeto[];
  isLocalPreview: boolean;
}

const LOCAL_CERT_KEYS = [
  "formacao_local_certificados_v1",
  "formacao_certificados_v1",
  "formacao_certificates_v1",
];
const LOCAL_PROJ_KEYS = [
  "formacao_local_projetos_v1",
  "formacao_projetos_v1",
];

function readLocalArray<T>(keys: string[]): T[] {
  if (typeof window === "undefined") return [];
  const results: T[] = [];
  for (const key of keys) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        results.push(...(parsed as T[]));
      } else if (parsed && typeof parsed === "object") {
        results.push(...(Object.values(parsed) as T[]));
      }
    } catch {
      // ignore malformed entries
    }
  }
  return results;
}

function formatDatePtBr(iso?: string | null): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export default function DevPortfolioPage() {
  const params = useParams<{ usuario: string }>();
  const rawUsuario = decodeURIComponent(params?.usuario ?? "local").trim();
  const isExplicitLocal = rawUsuario.toLowerCase() === "local";

  const {
    loading: platformLoading,
    perfil: myPerfil,
    xp: myXp,
    progressMap: myProgressMap,
  } = usePlatform();

  const [remoteData, setRemoteData] = useState<Omit<PortfolioPayload, "isLocalPreview"> | null>(
    null,
  );
  const [fetching, setFetching] = useState(!isExplicitLocal);
  const [notFound, setNotFound] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [localCerts, setLocalCerts] = useState<PortfolioCertificado[]>([]);
  const [localProjs, setLocalProjs] = useState<PortfolioProjeto[]>([]);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    const rawCerts = readLocalArray<PortfolioCertificado>(LOCAL_CERT_KEYS);
    const dedupCerts = new Map<string, PortfolioCertificado>();
    for (const c of rawCerts) {
      if (c?.codigo) dedupCerts.set(c.codigo, c);
    }
    setLocalCerts(Array.from(dedupCerts.values()));
    setLocalProjs(readLocalArray<PortfolioProjeto>(LOCAL_PROJ_KEYS));
    try {
      const saved = window.localStorage.getItem("formacao_guest_name_v1");
      if (saved?.trim()) setGuestName(saved.trim());
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (isExplicitLocal) {
      setFetching(false);
      setNotFound(false);
      setRemoteData(null);
      return;
    }

    let active = true;
    setFetching(true);
    setNotFound(false);

    fetch(`/api/portfolio/${encodeURIComponent(rawUsuario)}`)
      .then(async (res) => {
        if (!res.ok) {
          if (active) {
            setRemoteData(null);
            setNotFound(true);
          }
          return;
        }
        const json = (await res.json()) as {
          perfil: PortfolioPerfil | null;
          progresso?: PortfolioProgressRow[];
          certificados?: PortfolioCertificado[];
          projetos?: PortfolioProjeto[];
        };
        if (active) {
          if (json.perfil) {
            setRemoteData({
              perfil: json.perfil,
              progresso: json.progresso ?? [],
              certificados: json.certificados ?? [],
              projetos: json.projetos ?? [],
            });
            setNotFound(false);
          } else {
            setRemoteData(null);
            setNotFound(true);
          }
        }
      })
      .catch(() => {
        if (active) {
          setRemoteData(null);
          setNotFound(true);
        }
      })
      .finally(() => {
        if (active) setFetching(false);
      });

    return () => {
      active = false;
    };
  }, [isExplicitLocal, rawUsuario]);

  const matchesCurrentUser = useMemo(() => {
    if (isExplicitLocal) return true;
    if (!myPerfil) return false;
    const lower = rawUsuario.toLowerCase();
    return (
      myPerfil.id.toLowerCase() === lower ||
      (myPerfil.github_usuario?.toLowerCase() ?? "") === lower
    );
  }, [isExplicitLocal, myPerfil, rawUsuario]);

  const portfolio: PortfolioPayload | null = useMemo(() => {
    if (remoteData) {
      if (matchesCurrentUser) {
        const certCodes = new Set(remoteData.certificados.map((c) => c.codigo));
        const mergedCerts = [
          ...remoteData.certificados,
          ...localCerts.filter((c) => c.codigo && !certCodes.has(c.codigo)),
        ];
        const projKeys = new Set(
          remoteData.projetos.map((p) => `${p.trilha_slug}:${p.missao_id ?? p.titulo}`),
        );
        const mergedProjs = [
          ...remoteData.projetos,
          ...localProjs.filter(
            (p) => !projKeys.has(`${p.trilha_slug}:${p.missao_id ?? p.titulo}`),
          ),
        ];
        return {
          ...remoteData,
          certificados: mergedCerts,
          projetos: mergedProjs,
          isLocalPreview: false,
        };
      }
      return { ...remoteData, isLocalPreview: false };
    }

    if (isExplicitLocal || matchesCurrentUser) {
      const completedLocal: PortfolioProgressRow[] = Object.values(myProgressMap)
        .filter((item) => item.situacao === "concluido")
        .map((item) => ({
          trilha_slug: item.trilha_slug,
          exercicio_slug: item.exercicio_slug,
          situacao: item.situacao,
          data_conclusao: item.data_conclusao ?? null,
        }));

      return {
        perfil: {
          id: myPerfil?.id ?? "local",
          github_usuario: myPerfil?.github_usuario ?? null,
          nome_completo:
            myPerfil?.nome_completo ||
            myPerfil?.github_usuario ||
            guestName ||
            "Desenvolvedor em Formação",
          avatar_url: myPerfil?.avatar_url ?? null,
          xp: myXp,
        },
        progresso: completedLocal,
        certificados: localCerts,
        projetos: localProjs,
        isLocalPreview: true,
      };
    }

    return null;
  }, [
    remoteData,
    matchesCurrentUser,
    isExplicitLocal,
    myPerfil,
    myXp,
    myProgressMap,
    localCerts,
    localProjs,
    guestName,
  ]);

  const streak: StudyStreakInfo = useMemo(
    () => computeStudyStreak(portfolio?.progresso ?? []),
    [portfolio],
  );

  const trackCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const row of portfolio?.progresso ?? []) {
      map[row.trilha_slug] = (map[row.trilha_slug] ?? 0) + 1;
    }
    return map;
  }, [portfolio]);

  const trackMetaBySlug = useMemo(() => {
    const map: Record<string, (typeof TRACKS)[number]> = {};
    for (const t of TRACKS) {
      map[t.slug] = t;
    }
    return map;
  }, []);

  async function handleSharePortfolio() {
    if (typeof window === "undefined") return;
    const shareUrl = window.location.href;
    const displayName =
      portfolio?.perfil.nome_completo ||
      portfolio?.perfil.github_usuario ||
      "Desenvolvedor";

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Portfólio Dev · ${displayName}`,
          text: `Confira o portfólio técnico de ${displayName} na Formação Dev!`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // usuário cancelou share nativo — segue para cópia do link
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      toast.success("Link do portfólio copiado para a área de transferência!");
      setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      toast.info(`Compartilhe este link: ${shareUrl}`);
    }
  }

  if (fetching || (isExplicitLocal && platformLoading)) {
    return (
      <div className={s.root}>
        <main className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
          <Skeleton className="h-48 rounded-2xl" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
          </div>
          <Skeleton className="h-52 rounded-2xl" />
        </main>
      </div>
    );
  }

  if (!portfolio || (notFound && !isExplicitLocal && !matchesCurrentUser)) {
    return (
      <div className={s.root}>
        <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-12 sm:px-6">
          <div className={`${s.card} w-full space-y-5 p-8 text-center`}>
            <span
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border ${s.line} ${s.muted}`}
              style={{ background: "var(--iso-stage)" }}
            >
              <UserX className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold tracking-tight">
                Portfólio não encontrado
              </h1>
              <p className={`${s.muted} text-sm leading-relaxed`}>
                Não encontramos um desenvolvedor público com o identificador{" "}
                <span className={`${s.mono} font-bold`} style={{ color: "var(--iso-text)" }}>
                  {rawUsuario}
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link href="/dev/local" className={s.btnBrand}>
                Ver meu portfólio local
              </Link>
              <Link href="/ranking" className={s.btn}>
                Explorar Ranking
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const displayName =
    portfolio.perfil.nome_completo ||
    portfolio.perfil.github_usuario ||
    "Desenvolvedor Formação Dev";
  const levelInfo = getLevelInfo(portfolio.perfil.xp);
  const totalExercisesAllTracks = Object.values(TRACK_TOTALS).reduce((acc, n) => acc + n, 0);
  const activeTracksCount = TRACKS.filter((t) => (trackCounts[t.slug] ?? 0) > 0).length;

  const hud = [
    {
      k: "XP Acumulado",
      v: `${portfolio.perfil.xp}`,
      sub: `Nv. ${levelInfo.level}`,
      brand: true,
    },
    {
      k: "Exercícios",
      v: `${portfolio.progresso.length}`,
      sub: `de ${totalExercisesAllTracks}`,
    },
    {
      k: "Ofensiva",
      v: `${streak.currentStreak}d`,
      sub: `recorde ${streak.longestStreak}d`,
    },
    {
      k: "Certificados",
      v: `${portfolio.certificados.length}`,
      sub: "verificáveis",
    },
    {
      k: "Projetos",
      v: `${portfolio.projetos.length}`,
      sub: "entregues",
    },
  ];

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-10 px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12 lg:px-8">
        {/* Hero do Portfólio + HUD Numérico */}
        <section className={`${s.card} space-y-6 p-5 sm:p-8`}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar
                src={portfolio.perfil.avatar_url ?? undefined}
                name={displayName}
                size="lg"
              />
              <div className="min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="min-w-0 break-words text-2xl font-black tracking-tight sm:text-3xl">
                    {displayName}
                  </h1>
                  <span className={s.pillBrand}>
                    Nível {levelInfo.level} · {levelInfo.title}
                  </span>
                  <span
                    className={s.pill}
                    style={{
                      color: portfolio.isLocalPreview
                        ? "var(--iso-warn-left)"
                        : "var(--iso-ok-left)",
                    }}
                  >
                    {portfolio.isLocalPreview ? "Prévia Local" : "Portfólio Público"}
                  </span>
                </div>

                <div className={`flex flex-wrap items-center gap-3 text-xs ${s.muted}`}>
                  {portfolio.perfil.github_usuario && (
                    <a
                      href={`https://github.com/${portfolio.perfil.github_usuario}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold transition hover:opacity-80"
                      style={{ color: "var(--iso-text)" }}
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      @{portfolio.perfil.github_usuario}
                    </a>
                  )}
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Flame
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--iso-warn-left)" }}
                      aria-hidden="true"
                    />
                    Ofensiva atual: {streak.currentStreak}{" "}
                    {streak.currentStreak === 1 ? "dia" : "dias"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Trophy
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    Recorde: {streak.longestStreak}{" "}
                    {streak.longestStreak === 1 ? "dia" : "dias"}
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                  <button
                    type="button"
                    onClick={handleSharePortfolio}
                    className={`${s.btnBrand} w-full cursor-pointer sm:w-auto`}
                  >
                    {copiedShare ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{copiedShare ? "Link Copiado!" : "Compartilhar Portfólio"}</span>
                  </button>
                  {portfolio.isLocalPreview && (
                    <Link href="/perfil" className={`${s.btn} w-full sm:w-auto`}>
                      Editar Perfil
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Evolução de nível compacta */}
            <div className={`${s.stage} w-full space-y-2.5 p-4 lg:w-80`}>
              <div className="flex items-center justify-between text-xs">
                <span className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.08em]`}>
                  <Sparkles
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                  Experiência
                </span>
                <span className={`${s.mono} text-base font-extrabold tabular-nums`}>
                  {portfolio.perfil.xp} XP
                </span>
              </div>
              <div className={s.bar}>
                <div className={s.barFill} style={{ width: `${levelInfo.progressPct}%` }} />
              </div>
              <p className={`${s.mono} ${s.muted} text-[11px]`}>
                {levelInfo.nextXp
                  ? `${levelInfo.progressPct}% rumo a ${levelInfo.nextXp} XP`
                  : "Nível máximo atingido!"}
              </p>
            </div>
          </div>

          {/* HUD Numérico Limpo */}
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {hud.map((h) => (
              <div key={h.k} className={`${s.stage} px-4 py-3.5`}>
                <dt
                  className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}
                >
                  {h.k}
                </dt>
                <dd
                  className={`${s.mono} mt-1 text-2xl font-extrabold tabular-nums`}
                  style={h.brand ? { color: "var(--iso-brand-left)" } : undefined}
                >
                  {h.v}
                </dd>
                <p className={`${s.mono} ${s.muted} mt-0.5 text-[11px]`}>{h.sub}</p>
              </div>
            ))}
          </dl>
        </section>

        {/* Mapa de Calor de Atividade */}
        <section>
          <ActivityHeatmap
            dailyCounts={streak.dailyCounts}
            title="Atividade de estudos (últimos 12 meses)"
          />
        </section>

        {/* Domínio nas Trilhas com IsoTower + .meter */}
        <section className="space-y-4" aria-labelledby="portfolio-trilhas-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1.5">
              <span className={s.pill}>Vitrine Técnica</span>
              <h2 id="portfolio-trilhas-heading" className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Progresso nas Trilhas
              </h2>
              <p className={`${s.muted} text-xs sm:text-sm`}>
                Evolução prática em Back-end, Front-end, Bancos de Dados, Linux, DevOps e Segurança.
              </p>
            </div>
            <span className={s.pillBrand}>
              {activeTracksCount} / {TRACKS.length} ativas
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TRACKS.map((track) => {
              const total = TRACK_TOTALS[track.slug] ?? 20;
              const done = trackCounts[track.slug] ?? 0;
              const pct = Math.min(100, Math.round((done / total) * 100));
              const lit = Math.round((pct / 100) * 12);
              const brand = getTrackBrandTheme(track.slug);

              return (
                <Link
                  key={track.slug}
                  href={`/trilha/${track.slug}`}
                  className={`${s.trackCard} flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5`}
                  style={{ ["--acc" as string]: brand.accent }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-2">
                      <span className={s.techTile} aria-hidden="true">
                        <TrackBrandIcon slug={track.slug} className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="line-clamp-2 text-sm font-extrabold leading-snug tracking-tight">
                          {track.title}
                        </h3>
                        <p className={`${s.mono} ${s.muted} mt-0.5 text-[11px] tabular-nums`}>
                          {done} de {total} exercícios
                        </p>
                      </div>
                    </div>

                    <IsoTower done={done} total={total} size="sm" />
                  </div>

                  <div className="space-y-2">
                    <div className={s.meter} aria-hidden="true">
                      {Array.from({ length: 12 }).map((_, k) => (
                        <span key={k} data-on={k < lit ? "" : undefined} />
                      ))}
                    </div>
                    <div className={`${s.mono} flex items-center justify-between text-[11px]`}>
                      <span
                        style={
                          pct === 100
                            ? { color: "var(--iso-ok-left)", fontWeight: 700 }
                            : undefined
                        }
                        className={pct === 100 ? undefined : s.muted}
                      >
                        {pct}%
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-bold"
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        Ver trilha
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Certificados Verificados */}
        <section className="space-y-4" aria-labelledby="portfolio-certs-heading">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={s.pillBrand}>
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Autoridade
              </span>
              <h2 id="portfolio-certs-heading" className="text-xl font-extrabold tracking-tight">
                Certificados Verificados
              </h2>
            </div>
            <span className={s.pill}>{portfolio.certificados.length}</span>
          </div>

          {portfolio.certificados.length === 0 ? (
            <div className={`${s.stage} space-y-2 p-6 text-center`}>
              <ShieldCheck className={`mx-auto h-7 w-7 ${s.muted}`} aria-hidden="true" />
              <p className="text-sm font-extrabold">Nenhum certificado emitido ainda</p>
              <p className={`${s.muted} mx-auto max-w-md text-xs leading-relaxed`}>
                Conclua avaliações de proficiência nas trilhas para conquistar certificados
                verificáveis com código único.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.certificados.map((cert) => {
                const track = trackMetaBySlug[cert.trilha_slug];
                return (
                  <article
                    key={cert.codigo}
                    className={`${s.card} flex flex-col justify-between gap-4 p-5`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={s.pill}
                          style={{ color: "var(--iso-ok-left)" }}
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Verificado
                        </span>
                        <span className={`${s.mono} text-xs font-extrabold tabular-nums`}>
                          {cert.nota_pct}%
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold tracking-tight">
                        {track?.title ?? cert.trilha_slug.toUpperCase()}
                      </h3>
                      <p className={`${s.muted} text-xs`}>
                        Emitido para{" "}
                        <strong style={{ color: "var(--iso-text)" }}>{cert.nome_aluno}</strong>
                        {cert.carga_horaria ? ` · ${cert.carga_horaria}h` : ""}
                      </p>
                      <p className={`${s.mono} ${s.muted} text-[11px]`}>
                        Código: {cert.codigo}
                      </p>
                    </div>

                    <div
                      className={`flex items-center justify-between border-t ${s.line} pt-3 text-xs`}
                    >
                      <span className={`${s.mono} ${s.muted}`}>
                        {formatDatePtBr(cert.data_emissao)}
                      </span>
                      <Link
                        href={`/certificado/${encodeURIComponent(cert.codigo)}`}
                        className="inline-flex items-center gap-1 font-bold hover:underline"
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        Validar
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Projetos de Portfólio */}
        <section className="space-y-4" aria-labelledby="portfolio-projetos-heading">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={s.pill}>
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                Entregas
              </span>
              <h2 id="portfolio-projetos-heading" className="text-xl font-extrabold tracking-tight">
                Projetos de Portfólio
              </h2>
            </div>
            <span className={s.pill}>{portfolio.projetos.length}</span>
          </div>

          {portfolio.projetos.length === 0 ? (
            <div className={`${s.stage} space-y-2 p-6 text-center`}>
              <FolderGit2 className={`mx-auto h-7 w-7 ${s.muted}`} aria-hidden="true" />
              <p className="text-sm font-extrabold">
                Nenhum projeto de portfólio entregue ainda
              </p>
              <p className={`${s.muted} mx-auto max-w-md text-xs leading-relaxed`}>
                Envie seus repositórios GitHub e links de demonstração nas missões práticas para
                exibir projetos reais no seu portfólio.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {portfolio.projetos.map((proj, idx) => {
                const track = trackMetaBySlug[proj.trilha_slug];
                return (
                  <article
                    key={proj.id ?? `${proj.trilha_slug}-${proj.titulo}-${idx}`}
                    className={`${s.card} flex flex-col justify-between gap-4 p-5`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className={s.pillBrand}>
                          {track?.title ?? proj.trilha_slug}
                        </span>
                        {proj.data_entrega && (
                          <span className={`${s.mono} ${s.muted} text-[11px]`}>
                            {formatDatePtBr(proj.data_entrega)}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-extrabold tracking-tight">{proj.titulo}</h3>
                      {proj.resumo && (
                        <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                          {proj.resumo}
                        </p>
                      )}
                    </div>

                    <div className={`flex flex-wrap items-center gap-2 border-t ${s.line} pt-3`}>
                      <a
                        href={proj.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${s.btn} !px-3 !py-1.5 !text-xs`}
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Repositório
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {proj.demo_url && (
                        <a
                          href={proj.demo_url}
                          target="_blank"
                          rel="noreferrer"
                          className={`${s.btnBrand} !px-3 !py-1.5 !text-xs`}
                        >
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          Demo ao Vivo
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
