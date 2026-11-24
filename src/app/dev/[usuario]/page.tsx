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
import { Avatar, Badge, Button, Card, Progress, toast } from "lopes-ui";
import { TRACKS } from "@/lib/track-meta";
import {
  TRACK_TOTALS,
  computeStudyStreak,
  getLevelInfo,
  type StudyStreakInfo,
} from "@/lib/gamification";
import { usePlatform } from "@/context/PlatformContext";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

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
    null
  );
  const [fetching, setFetching] = useState(!isExplicitLocal);
  const [notFound, setNotFound] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [localCerts, setLocalCerts] = useState<PortfolioCertificado[]>([]);
  const [localProjs, setLocalProjs] = useState<PortfolioProjeto[]>([]);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    setLocalCerts(readLocalArray<PortfolioCertificado>(LOCAL_CERT_KEYS));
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
      // Se for o próprio usuário visualizando seu portfólio remoto, mescla certificados/projetos locais ainda não sincronizados
      if (matchesCurrentUser) {
        const certCodes = new Set(remoteData.certificados.map((c) => c.codigo));
        const mergedCerts = [
          ...remoteData.certificados,
          ...localCerts.filter((c) => c.codigo && !certCodes.has(c.codigo)),
        ];
        const projKeys = new Set(
          remoteData.projetos.map((p) => `${p.trilha_slug}:${p.missao_id ?? p.titulo}`)
        );
        const mergedProjs = [
          ...remoteData.projetos,
          ...localProjs.filter(
            (p) => !projKeys.has(`${p.trilha_slug}:${p.missao_id ?? p.titulo}`)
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

    // Fallback para portfólio local do usuário atual (ou /dev/local)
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
    [portfolio]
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
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="h-44 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
        </div>
        <div className="h-48 animate-pulse rounded-xl bg-surface-muted" />
      </main>
    );
  }

  if (!portfolio || (notFound && !isExplicitLocal && !matchesCurrentUser)) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 sm:px-6 py-16 text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-muted text-muted-foreground">
          <UserX className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-foreground">
            Portfólio não encontrado
          </h1>
          <p className="text-sm text-muted-foreground">
            Não encontramos um desenvolvedor público com o identificador{" "}
            <span className="font-mono text-foreground">{rawUsuario}</span>.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/dev/local">
            <Button variant="brand" size="sm">
              Ver meu portfólio local
            </Button>
          </Link>
          <Link href="/ranking">
            <Button variant="outline" size="sm">
              Explorar Ranking
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const displayName =
    portfolio.perfil.nome_completo ||
    portfolio.perfil.github_usuario ||
    "Desenvolvedor Formação Dev";
  const levelInfo = getLevelInfo(portfolio.perfil.xp);
  const totalExercisesAllTracks = Object.values(TRACK_TOTALS).reduce(
    (acc, n) => acc + n,
    0
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Hero do Portfólio */}
      <SpotlightCard className="rounded-2xl p-5 sm:p-8">
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar
              src={portfolio.perfil.avatar_url ?? undefined}
              name={displayName}
              size="lg"
            />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                  {displayName}
                </h1>
                <Badge variant={levelInfo.badgeVariant} className="px-2.5 py-0.5 text-xs">
                  Nível {levelInfo.level} · {levelInfo.title}
                </Badge>
                {portfolio.isLocalPreview ? (
                  <Badge variant="warning" className="px-2.5 py-0.5 text-xs">
                    Prévia Local
                  </Badge>
                ) : (
                  <Badge variant="success" className="px-2.5 py-0.5 text-xs">
                    Portfólio Público
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                {portfolio.perfil.github_usuario && (
                  <a
                    href={`https://github.com/${portfolio.perfil.github_usuario}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-brand transition"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    @{portfolio.perfil.github_usuario}
                  </a>
                )}
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <Flame className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  Ofensiva atual: {streak.currentStreak}{" "}
                  {streak.currentStreak === 1 ? "dia" : "dias"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Trophy className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Recorde: {streak.longestStreak}{" "}
                  {streak.longestStreak === 1 ? "dia" : "dias"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  variant="brand"
                  size="sm"
                  onClick={handleSharePortfolio}
                  leftIcon={
                    copiedShare ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Share2 className="h-3.5 w-3.5" />
                    )
                  }
                >
                  {copiedShare ? "Link Copiado!" : "Compartilhar Portfólio"}
                </Button>
                {portfolio.isLocalPreview && (
                  <Link href="/perfil">
                    <Button variant="outline" size="sm">
                      Editar Perfil
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-72 rounded-xl border border-border bg-surface-muted/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Experiência Acumulada
              </span>
              <span className="font-extrabold text-base text-foreground tabular-nums">
                {portfolio.perfil.xp} XP
              </span>
            </div>
            <Progress value={levelInfo.progressPct} size="sm" tone="primary" />
            <p className="text-[11px] text-muted-foreground">
              {levelInfo.nextXp
                ? `${levelInfo.progressPct}% rumo a ${levelInfo.nextXp} XP`
                : "Nível máximo atingido!"}
            </p>
          </div>
        </div>
      </SpotlightCard>

      {/* Métricas Rápidas */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card variant="default" radius="xl" className="p-4 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Exercícios Concluídos</p>
          <p className="text-2xl font-extrabold text-foreground tabular-nums">
            {portfolio.progresso.length}
            <span className="text-xs font-medium text-muted-foreground ml-1">
              / {totalExercisesAllTracks}
            </span>
          </p>
        </Card>
        <Card variant="default" radius="xl" className="p-4 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Ofensiva de Estudos</p>
          <p className="text-2xl font-extrabold text-foreground tabular-nums">
            {streak.currentStreak}
            <span className="text-xs font-medium text-muted-foreground ml-1">
              {streak.currentStreak === 1 ? "dia" : "dias"} (recorde {streak.longestStreak})
            </span>
          </p>
        </Card>
        <Card variant="default" radius="xl" className="p-4 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Certificados Verificados</p>
          <p className="text-2xl font-extrabold text-foreground tabular-nums">
            {portfolio.certificados.length}
          </p>
        </Card>
        <Card variant="default" radius="xl" className="p-4 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Projetos Entregues</p>
          <p className="text-2xl font-extrabold text-foreground tabular-nums">
            {portfolio.projetos.length}
          </p>
        </Card>
      </section>

      {/* Mapa de Calor de Atividade */}
      <section>
        <ActivityHeatmap
          dailyCounts={streak.dailyCounts}
          title="Mapa de Atividade de Estudos (13 semanas)"
        />
      </section>

      {/* Progresso nas 7 Trilhas */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Progresso nas 7 Trilhas
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Evolução prática em Back-end, Front-end, Linux, DevOps e Segurança.
            </p>
          </div>
          <Badge variant="neutral" className="px-2.5 py-1 text-xs">
            {TRACKS.filter((t) => (trackCounts[t.slug] ?? 0) > 0).length} / {TRACKS.length} ativas
          </Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TRACKS.map((track) => {
            const total = TRACK_TOTALS[track.slug] ?? 20;
            const done = trackCounts[track.slug] ?? 0;
            const pct = Math.min(100, Math.round((done / total) * 100));
            return (
              <SpotlightCard key={track.slug} className="rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-foreground truncate">
                      {track.title}
                    </h3>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {done} de {total} exercícios
                    </p>
                  </div>
                  <Badge
                    variant={pct === 100 ? "success" : pct > 0 ? "primary" : "neutral"}
                    className="px-2 py-0.5 text-[10px] shrink-0"
                  >
                    {pct}%
                  </Badge>
                </div>

                <Progress
                  value={pct}
                  size="sm"
                  tone={pct === 100 ? "success" : "primary"}
                />

                <Link
                  href={`/trilha/${track.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  Ver trilha
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Certificados Verificados */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Certificados Verificados
            </h2>
          </div>
          <Badge variant="primary" className="px-2.5 py-0.5 text-xs">
            {portfolio.certificados.length}
          </Badge>
        </div>

        {portfolio.certificados.length === 0 ? (
          <Card variant="default" radius="xl" className="p-6 text-center space-y-2">
            <ShieldCheck
              className="mx-auto h-7 w-7 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-foreground">
              Nenhum certificado emitido ainda
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Conclua avaliações de proficiência nas trilhas para conquistar certificados
              verificáveis com código único.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.certificados.map((cert) => {
              const track = trackMetaBySlug[cert.trilha_slug];
              return (
                <Card
                  key={cert.codigo}
                  variant="default"
                  radius="xl"
                  className="p-4 flex flex-col justify-between gap-4 border-brand-border/60"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                        <CheckCircle2 className="mr-1 inline h-3 w-3" />
                        Verificado
                      </Badge>
                      <span className="text-xs font-bold text-foreground tabular-nums">
                        {cert.nota_pct}%
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {track?.title ?? cert.trilha_slug.toUpperCase()}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Emitido para <strong className="text-foreground">{cert.nome_aluno}</strong>
                      {cert.carga_horaria ? ` · ${cert.carga_horaria}h` : ""}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Código: {cert.codigo}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs">
                    <span className="text-muted-foreground">
                      {formatDatePtBr(cert.data_emissao)}
                    </span>
                    <Link
                      href={`/certificado/${encodeURIComponent(cert.codigo)}`}
                      className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
                    >
                      Validar
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Projetos de Portfólio */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderGit2 className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Projetos de Portfólio
            </h2>
          </div>
          <Badge variant="neutral" className="px-2.5 py-0.5 text-xs">
            {portfolio.projetos.length}
          </Badge>
        </div>

        {portfolio.projetos.length === 0 ? (
          <Card variant="default" radius="xl" className="p-6 text-center space-y-2">
            <FolderGit2
              className="mx-auto h-7 w-7 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-foreground">
              Nenhum projeto de portfólio entregue ainda
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Envie seus repositórios GitHub e links de demonstração nas missões práticas
              para exibir projetos reais no seu portfólio.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {portfolio.projetos.map((proj, idx) => {
              const track = trackMetaBySlug[proj.trilha_slug];
              return (
                <Card
                  key={proj.id ?? `${proj.trilha_slug}-${proj.titulo}-${idx}`}
                  variant="default"
                  radius="xl"
                  className="p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="primary" className="px-2 py-0.5 text-[10px]">
                        {track?.title ?? proj.trilha_slug}
                      </Badge>
                      {proj.data_entrega && (
                        <span className="text-[11px] text-muted-foreground">
                          {formatDatePtBr(proj.data_entrega)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-foreground">{proj.titulo}</h3>
                    {proj.resumo && (
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {proj.resumo}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/60">
                    <a
                      href={proj.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground hover:border-brand hover:text-brand transition"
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
                        className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:opacity-90 transition"
                      >
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        Demo ao Vivo
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
