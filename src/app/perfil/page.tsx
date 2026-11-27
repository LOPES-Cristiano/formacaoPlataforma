"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  Crown,
  Download,
  Flame,
  Globe,
  Laptop,
  Layers,
  Lock,
  LogIn,
  Moon,
  Pencil,
  Rocket,
  Sparkles,
  StickyNote,
  Sun,
  Terminal,
  Upload,
  X,
} from "lucide-react";
import { Avatar, SegmentedControl, useTheme } from "lopes-ui";
import { TRACKS } from "@/lib/track-meta";
import { usePlatform } from "@/context/PlatformContext";
import {
  ACHIEVEMENTS,
  computeStudyStreak,
  getLevelInfo,
  TRACK_TOTALS,
  type AchievementDef,
} from "@/lib/gamification";
import { getLocalCertificates, type CertificateRecord } from "@/lib/certificates";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { CompetencyMapCard } from "@/components/CompetencyMapCard";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import {
  BenchFigure,
  BZ,
  combinePresets,
  createCertificatePreset,
  createCoinStackPreset,
  LIVE_FIT,
  makeScene,
  type CalloutDef,
  type Group,
  type Scene,
} from "@/components/iso";
import { IsoTower } from "@/components/iso/IsoTower";
import s from "@/components/iso/IsoHome.module.css";

const ICON_MAP: Record<AchievementDef["iconName"], typeof Rocket> = {
  Terminal,
  Rocket,
  Flame,
  Award,
  Layers,
  Globe,
  Sparkles,
  Crown,
};

const profileCoins = createCoinStackPreset({
  id: "pxp",
  x: 50,
  y: 64,
  z: BZ,
  tone: "brand",
  label: "XP",
  ariaLabel: "Sua pilha de XP",
  count: 6,
});

const profileCert = createCertificatePreset({
  id: "pcert",
  x: 152,
  y: 64,
  z: BZ,
  tone: "brand",
  ariaLabel: "Placa de Certificado de Autoridade",
});

const PROFILE_BENCH_PARTS = combinePresets(profileCoins, profileCert);

function createProfileBenchScene(xp: number, level: number, certsCount: number): Scene {
  const coinCount = Math.max(1, Math.min(6, Math.max(level, xp > 0 ? 2 : 1)));
  const hasCerts = certsCount > 0;

  const pose: Group = {
    ...profileCoins.pose({ count: coinCount, delay: 40 }),
    ...profileCert.pose({ sealed: hasCerts, delay: 100 }),
  };

  const callouts: CalloutDef[] = [
    {
      id: "pc-xp",
      part: `pxp-coin${coinCount - 1}`,
      text: `${xp} XP · Nv. ${level}`,
      tone: "brand",
      steps: [0],
      stem: 22,
    },
    {
      id: "pc-cert",
      part: hasCerts ? "pcert-seal" : "pcert-plate",
      text: hasCerts
        ? `${certsCount} ${certsCount === 1 ? "certificado selado" : "certificados selados"} ✓`
        : "Conquiste seu 1º selo",
      tone: hasCerts ? "ok" : "ink",
      steps: [0],
      stem: hasCerts ? 24 : 18,
    },
  ];

  return makeScene({
    parts: PROFILE_BENCH_PARTS,
    poses: [pose],
    wires: [
      {
        id: "w-prof-cert",
        points: [
          [96, 87, BZ + 0.6],
          [126, 87, BZ + 0.6],
          [152, 82, BZ + 0.6],
        ],
        steps: hasCerts ? [0] : [],
        tone: "ok",
      },
    ],
    callouts,
    fit: LIVE_FIT,
    headroom: 58,
  });
}

export default function PerfilPage() {
  const { mode, setTheme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    isAuthenticated,
    perfil,
    xp,
    progressMap,
    unlockedAchievements,
    hasExecutedCode,
    bookmarks,
    notesMap,
    getTrackCompletedCount,
    exportBackupJson,
    importBackupJson,
    updateDisplayName,
  } = usePlatform();

  const [guestName, setGuestName] = useState<string | null>(null);
  const [certs, setCerts] = useState<CertificateRecord[]>([]);

  useEffect(() => {
    const local = getLocalCertificates();
    setCerts(local);
    if (isAuthenticated) {
      fetch("/api/certificados")
        .then((r) => (r.ok ? r.json() : { certificados: [] }))
        .then((data: { certificados?: CertificateRecord[] }) => {
          const remote = data.certificados ?? [];
          if (remote.length > 0) {
            const byCode = new Map<string, CertificateRecord>();
            for (const c of [...local, ...remote]) byCode.set(c.codigo, c);
            setCerts(Array.from(byCode.values()));
          }
        })
        .catch(() => {});
    }
  }, [isAuthenticated]);

  const streak = useMemo(
    () => computeStudyStreak(Object.values(progressMap)),
    [progressMap],
  );
  const portfolioHref = `/dev/${perfil?.github_usuario || "local"}`;
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [savingName, setSavingName] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("formacao_guest_name_v1");
      if (saved) setGuestName(saved);
    } catch {
      // ignore
    }
  }, []);

  const levelInfo = useMemo(() => getLevelInfo(xp), [xp]);

  const completedEntries = useMemo(
    () =>
      Object.values(progressMap)
        .filter((p) => p.situacao === "concluido")
        .sort((a, b) => (b.data_conclusao ?? "").localeCompare(a.data_conclusao ?? "")),
    [progressMap],
  );

  const notesList = useMemo(
    () => Object.values(notesMap).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [notesMap],
  );

  const tracksStarted = useMemo(() => {
    const set = new Set(Object.values(progressMap).map((p) => p.trilha_slug));
    return set.size;
  }, [progressMap]);

  const unlockedSet = useMemo(() => {
    const set = new Set(unlockedAchievements);
    const stats = {
      completedCount: completedEntries.length,
      tracksStartedCount: new Set(completedEntries.map((c) => c.trilha_slug)).size,
      tracksCompletedCount: 0,
      xp,
      hasExecutedCode,
    };
    for (const ach of ACHIEVEMENTS) {
      if (ach.check(stats)) set.add(ach.id);
    }
    return set;
  }, [completedEntries, hasExecutedCode, unlockedAchievements, xp]);

  const benchScene = useMemo(
    () => createProfileBenchScene(xp, levelInfo.level, certs.length),
    [xp, levelInfo.level, certs.length],
  );

  function handleDownloadBackup() {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `formacao-dev-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleUploadBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        importBackupJson(reader.result);
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  }

  const displayName =
    perfil?.nome_completo ||
    perfil?.github_usuario ||
    (isAuthenticated ? "Aluno" : guestName || "Modo Visitante");

  function startEditingName() {
    setNameDraft(displayName === "Modo Visitante" ? "" : displayName);
    setEditingName(true);
  }

  async function handleSaveName(e?: React.FormEvent) {
    e?.preventDefault();
    setSavingName(true);
    try {
      const ok = await updateDisplayName(nameDraft);
      if (ok) {
        if (!isAuthenticated) {
          setGuestName(nameDraft.trim().replace(/\s+/g, " "));
        }
        setEditingName(false);
      }
    } finally {
      setSavingName(false);
    }
  }

  const kpis = [
    { id: "xp", label: "XP acumulado", value: `${xp}`, brand: true },
    { id: "done", label: "Resolvidos", value: `${completedEntries.length}` },
    { id: "medals", label: "Medalhas", value: `${unlockedSet.size}/${ACHIEVEMENTS.length}` },
    { id: "tracks", label: "Trilhas", value: `${tracksStarted}/${TRACKS.length}` },
  ];

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-10 px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12 lg:px-8">
        {/* Cabeçalho do Perfil + Mini-Bancada Isométrica de Evolução */}
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]">
          {/* Card Principal do Aluno */}
          <div className={`${s.card} flex flex-col justify-between gap-6 p-5 sm:p-7`}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar src={perfil?.avatar_url ?? undefined} name={displayName} size="lg" />

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  {editingName ? (
                    <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setEditingName(false);
                        }}
                        placeholder="Seu nome"
                        maxLength={60}
                        autoFocus
                        aria-label="Editar nome de exibição"
                        style={{ background: "var(--iso-stage)" }}
                        className={`h-8 w-44 rounded-lg border ${s.line} px-2.5 text-sm font-bold focus:outline-none sm:w-56`}
                      />
                      <button
                        type="submit"
                        disabled={savingName}
                        aria-label="Salvar nome"
                        className={`${s.btnBrand} !h-8 !w-8 !p-0 cursor-pointer`}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingName(false)}
                        aria-label="Cancelar edição"
                        className={`${s.btn} !h-8 !w-8 !p-0 cursor-pointer`}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  ) : (
                    <div className="flex min-w-0 items-center gap-1.5">
                      <h1 className="min-w-0 break-words text-xl font-black tracking-tight sm:text-2xl">
                        {displayName}
                      </h1>
                      <button
                        type="button"
                        onClick={startEditingName}
                        aria-label="Alterar nome de exibição"
                        title="Alterar nome"
                        className={`${s.mini} cursor-pointer`}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <span className={s.pillBrand}>
                    Nv. {levelInfo.level} · {levelInfo.title}
                  </span>
                  <span
                    className={s.pill}
                    style={{
                      color: isAuthenticated ? "var(--iso-ok-left)" : "var(--iso-warn-left)",
                    }}
                  >
                    {isAuthenticated ? "Sincronizado na Nuvem" : "Progresso Local"}
                  </span>
                </div>

                <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                  {isAuthenticated
                    ? "Seus exercícios, XP e resoluções ficam salvos automaticamente na sua conta."
                    : "Você está praticando sem login. Entre na sua conta para salvar seu XP na nuvem e aparecer no Ranking!"}
                </p>

                <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                  {!isAuthenticated && (
                    <Link href="/login" className={`${s.btnBrand} w-full sm:w-auto`}>
                      <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Conectar conta gratuita</span>
                    </Link>
                  )}
                  <Link href={portfolioHref} className={`${s.btn} w-full sm:w-auto`}>
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver Portfólio Público</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Barra de evolução de nível + KPIs */}
            <div className="space-y-4">
              <div className={`${s.stage} space-y-2 p-3.5`}>
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                  <span className={`${s.mono} ${s.muted} font-bold uppercase tracking-[0.1em]`}>
                    Progresso de Nível · Ofensiva {streak.currentStreak}d
                  </span>
                  <span className={`${s.mono} font-extrabold tabular-nums`}>
                    {xp} XP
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

              <dl className={`grid grid-cols-2 gap-2.5 sm:grid-cols-4`}>
                {kpis.map((kpi) => (
                  <div key={kpi.id} className={`${s.stage} px-3.5 py-3`}>
                    <dt
                      className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}
                    >
                      {kpi.label}
                    </dt>
                    <dd
                      className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums`}
                      style={kpi.brand ? { color: "var(--iso-brand-left)" } : undefined}
                    >
                      {kpi.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Mini-Bancada Isométrica de Evolução */}
          <div className={`${s.stage} flex flex-col justify-between overflow-hidden`}>
            <div
              className={`flex items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}
            >
              <span className={s.pill}>Bancada de Evolução</span>
              <span className={`${s.mono} ${s.muted} text-[11px]`}>
                {certs.length > 0 ? "Certificação ativa" : "XP & Certificados"}
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-2 py-4">
              <BenchFigure
                scene={benchScene}
                step={0}
                tilt
                className="max-w-[440px]"
                label="Bancada isométrica de evolução com pilha de XP e certificado"
              />
            </div>
          </div>
        </section>

        {/* Heatmap de Constância */}
        <ActivityHeatmap
          dailyCounts={streak.dailyCounts}
          title="Sua constância nos últimos 12 meses"
        />

        {/* Mapa de Competências & Revisão Espaçada (SRS) */}
        <CompetencyMapCard />

        {/* Certificados Emitidos */}
        {certs.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={s.pillBrand}>
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Certificados
                </span>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Certificados de Autoridade ({certs.length})
                </h2>
              </div>
              <Link
                href={portfolioHref}
                className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                style={{ color: "var(--iso-brand-left)" }}
              >
                Ver no portfólio
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((cert) => {
                const trackObj = TRACKS.find((t) => t.slug === cert.trilha_slug);
                return (
                  <Link
                    key={cert.codigo}
                    href={`/certificado/${cert.codigo}`}
                    className={`${s.trackCard} flex flex-col justify-between gap-3 p-4 sm:p-5`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className={s.pillBrand}>
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        Verificado
                      </span>
                      <span
                        className={s.pill}
                        style={{ color: "var(--iso-ok-left)" }}
                      >
                        Nota {cert.nota_pct}%
                      </span>
                    </div>
                    <div>
                      <p className="text-base font-extrabold tracking-tight">
                        {trackObj?.title ?? cert.trilha_slug}
                      </p>
                      <p className={`${s.mono} ${s.muted} mt-1 text-xs`}>
                        {cert.codigo} · {cert.carga_horaria}h
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Desempenho por Trilha com IsoTower + .meter */}
        <section className="space-y-4" aria-labelledby="desempenho-trilhas-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1.5">
              <span className={s.pill}>Progresso modular</span>
              <h2 id="desempenho-trilhas-heading" className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Desempenho por Trilha
              </h2>
            </div>
            <span className={`${s.mono} ${s.muted} text-xs`}>
              {tracksStarted} de {TRACKS.length} iniciadas
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TRACKS.map((track) => {
              const total = TRACK_TOTALS[track.slug] ?? 20;
              const done = getTrackCompletedCount(track.slug);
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
                          {done}/{total} exercícios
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
                      <span className={s.muted}>{pct}% concluído</span>
                      <span
                        className="inline-flex items-center gap-1 font-bold"
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        Abrir
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Favoritos para Revisão & Anotações Pessoais */}
        <div className="grid gap-5 lg:grid-cols-2">
          <section className={`${s.card} space-y-3 p-5`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight">
                <Bookmark
                  className="h-4 w-4"
                  style={{ color: "var(--iso-warn-left)" }}
                  aria-hidden="true"
                />
                Exercícios Salvos para Revisão
              </h2>
              <span className={s.pill}>{bookmarks.length}</span>
            </div>

            {bookmarks.length === 0 ? (
              <p className={`${s.muted} py-3 text-xs leading-relaxed`}>
                Clique no ícone de marcador em qualquer exercício para salvá-lo aqui para revisão
                rápida.
              </p>
            ) : (
              <ul className="space-y-1">
                {bookmarks.slice(0, 8).map((key) => {
                  const [tSlug, exSlug] = key.split(":");
                  return (
                    <li key={key}>
                      <Link href={`/trilha/${tSlug}/${exSlug}`} className={s.lessonRow}>
                        <Bookmark
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--iso-warn-left)" }}
                          aria-hidden="true"
                        />
                        <span className={`${s.mono} min-w-0 flex-1 truncate text-xs font-bold`}>
                          {tSlug?.toUpperCase()} · {exSlug?.toUpperCase()}
                        </span>
                        <span
                          className={`${s.mono} shrink-0 text-xs font-bold`}
                          style={{ color: "var(--iso-brand-left)" }}
                        >
                          Revisar →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className={`${s.card} space-y-3 p-5`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight">
                <StickyNote
                  className="h-4 w-4"
                  style={{ color: "var(--iso-brand-left)" }}
                  aria-hidden="true"
                />
                Suas Anotações de Estudo
              </h2>
              <span className={s.pill}>{notesList.length}</span>
            </div>

            {notesList.length === 0 ? (
              <p className={`${s.muted} py-3 text-xs leading-relaxed`}>
                Escreva resumos na aba &quot;Minhas Notas&quot; dentro dos exercícios e consulte
                tudo aqui.
              </p>
            ) : (
              <div className="thin-scrollbar max-h-64 space-y-2 overflow-y-auto pr-1">
                {notesList.map((note) => (
                  <Link
                    key={note.key}
                    href={`/trilha/${note.trilhaSlug}/${note.exercicioSlug}`}
                    className={`${s.item} block transition hover:opacity-90`}
                  >
                    <p
                      className="truncate text-xs font-extrabold"
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      {note.exercicioTitulo}
                    </p>
                    <p className={`${s.muted} mt-1 line-clamp-2 text-xs leading-relaxed`}>
                      {note.content}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Galeria de Conquistas */}
        <section className="space-y-4" aria-labelledby="conquistas-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1">
              <span className={s.pill}>Gamificação</span>
              <h2 id="conquistas-heading" className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Conquistas & Medalhas
              </h2>
              <p className={`${s.muted} text-xs sm:text-sm`}>
                Desbloqueie medalhas conforme avança nos desafios práticos.
              </p>
            </div>
            <span className={s.pillBrand}>
              {unlockedSet.size} / {ACHIEVEMENTS.length} desbloqueadas
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = unlockedSet.has(ach.id);
              const Icon = ICON_MAP[ach.iconName] ?? Award;
              return (
                <div
                  key={ach.id}
                  className={`${s.card} flex flex-col justify-between gap-3 p-4 transition`}
                  style={
                    unlocked
                      ? {
                          borderColor: "color-mix(in oklab, var(--brand) 45%, var(--iso-line))",
                          background: "color-mix(in oklab, var(--brand) 7%, var(--iso-paper))",
                        }
                      : { opacity: 0.65 }
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl border"
                      style={
                        unlocked
                          ? {
                              background: "var(--brand)",
                              borderColor: "var(--brand)",
                              color: "var(--brand-foreground, #fff)",
                            }
                          : {
                              background: "var(--iso-stage)",
                              borderColor: "var(--iso-line)",
                              color: "var(--iso-text-muted)",
                            }
                      }
                    >
                      {unlocked ? (
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Lock className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>

                    <span
                      className={unlocked ? s.pillBrand : s.pill}
                      style={unlocked ? { color: "var(--iso-ok-left)" } : undefined}
                    >
                      {unlocked ? "Desbloqueada" : `+${ach.xpBonus} XP`}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold">{ach.title}</h3>
                    <p className={`${s.muted} mt-0.5 text-xs leading-relaxed`}>
                      {ach.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Preferências, Backup & Histórico Recente */}
        <div className="grid gap-5 lg:grid-cols-3">
          <section className={`${s.card} space-y-5 p-5`}>
            <div className="space-y-3">
              <div>
                <h2 className="text-base font-extrabold tracking-tight">Aparência do Sistema</h2>
                <p className={`${s.muted} mt-0.5 text-xs`}>
                  Escolha entre tema claro, escuro ou automático.
                </p>
              </div>
              <SegmentedControl
                fullWidth
                size="sm"
                value={mode}
                onChange={(val) => setTheme(val as "light" | "dark" | "system")}
                data={[
                  { value: "light", label: "Claro", icon: <Sun className="h-3.5 w-3.5" /> },
                  { value: "dark", label: "Escuro", icon: <Moon className="h-3.5 w-3.5" /> },
                  { value: "system", label: "Sistema", icon: <Laptop className="h-3.5 w-3.5" /> },
                ]}
              />
            </div>

            <div className={`space-y-2.5 border-t ${s.line} pt-4`}>
              <div>
                <h3 className="text-sm font-extrabold">Backup Local (.json)</h3>
                <p className={`${s.muted} text-xs`}>
                  Exporte ou restaure seu progresso, notas e favoritos.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className={`${s.btn} cursor-pointer !text-xs`}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Exportar
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`${s.btn} cursor-pointer !text-xs`}
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Importar
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleUploadBackup}
                  className="hidden"
                />
              </div>
            </div>
          </section>

          <section className={`${s.card} space-y-3 p-5 lg:col-span-2`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold tracking-tight">
                Últimos Exercícios Concluídos
              </h2>
              <span className={s.pill}>{completedEntries.length}</span>
            </div>

            {completedEntries.length === 0 ? (
              <p className={`${s.muted} py-4 text-xs leading-relaxed`}>
                Você ainda não concluiu nenhum exercício. Escolha uma trilha e comece agora!
              </p>
            ) : (
              <ul className="space-y-1">
                {completedEntries.slice(0, 6).map((item) => (
                  <li key={`${item.trilha_slug}:${item.exercicio_slug}`}>
                    <Link
                      href={`/trilha/${item.trilha_slug}/${item.exercicio_slug}`}
                      className={s.lessonRow}
                    >
                      <span className={`${s.navDot} ${s.navDotDone}`} aria-hidden="true">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className={`${s.mono} min-w-0 flex-1 truncate text-xs font-bold sm:text-sm`}>
                        {item.trilha_slug.toUpperCase()} · {item.exercicio_slug.toUpperCase()}
                      </span>
                      <span
                        className={`${s.mono} shrink-0 text-xs font-bold`}
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        Revisar →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
