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
import {
  Avatar,
  Badge,
  Button,
  Card,
  Progress,
  SegmentedControl,
  useTheme,
} from "lopes-ui";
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
import { SpotlightCard } from "@/components/tech/SpotlightCard";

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
    [progressMap]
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
        .sort((a, b) =>
          (b.data_conclusao ?? "").localeCompare(a.data_conclusao ?? "")
        ),
    [progressMap]
  );

  const notesList = useMemo(
    () =>
      Object.values(notesMap).sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt)
      ),
    [notesMap]
  );

  const tracksStarted = useMemo(() => {
    const s = new Set(Object.values(progressMap).map((p) => p.trilha_slug));
    return s.size;
  }, [progressMap]);

  const unlockedSet = useMemo(() => {
    const s = new Set(unlockedAchievements);
    const stats = {
      completedCount: completedEntries.length,
      tracksStartedCount: new Set(completedEntries.map((c) => c.trilha_slug)).size,
      tracksCompletedCount: 0,
      xp,
      hasExecutedCode,
    };
    for (const ach of ACHIEVEMENTS) {
      if (ach.check(stats)) s.add(ach.id);
    }
    return s;
  }, [completedEntries, hasExecutedCode, unlockedAchievements, xp]);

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

  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Profile Hero Card */}
      <SpotlightCard className="rounded-2xl p-5 sm:p-8">
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar
              src={perfil?.avatar_url ?? undefined}
              name={displayName}
              size="lg"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {editingName ? (
                  <form
                    onSubmit={handleSaveName}
                    className="flex items-center gap-1.5"
                  >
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
                      className="h-8 w-48 sm:w-56 rounded-lg border border-brand-border bg-input px-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
                    />
                    <button
                      type="submit"
                      disabled={savingName}
                      aria-label="Salvar nome"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-brand-foreground hover:bg-brand-hover disabled:opacity-50 transition cursor-pointer"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingName(false)}
                      aria-label="Cancelar edição"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                      {displayName}
                    </h1>
                    <button
                      type="button"
                      onClick={startEditingName}
                      aria-label="Alterar nome de exibição"
                      title="Alterar nome"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
                <Badge variant={levelInfo.badgeVariant} className="px-2.5 py-0.5 text-xs">
                  Nível {levelInfo.level} · {levelInfo.title}
                </Badge>
                {isAuthenticated ? (
                  <Badge variant="success" className="px-2.5 py-0.5 text-xs">
                    Sincronizado na Nuvem
                  </Badge>
                ) : (
                  <Badge variant="warning" className="px-2.5 py-0.5 text-xs">
                    Progresso Local
                  </Badge>
                )}
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground">
                {isAuthenticated
                  ? "Seus exercícios, XP e resoluções ficam salvos automaticamente na sua conta."
                  : "Você está praticando sem login. Entre na sua conta para salvar seu XP na nuvem e aparecer no Ranking!"}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {!isAuthenticated && (
                  <Link href="/login">
                    <Button
                      variant="brand"
                      size="sm"
                      leftIcon={<LogIn className="h-3.5 w-3.5" />}
                    >
                      Conectar conta gratuita
                    </Button>
                  </Link>
                )}
                <Link href={portfolioHref}>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Globe className="h-3.5 w-3.5" />}
                  >
                    Ver Portfólio Público
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full md:w-72 rounded-xl border border-border bg-surface-muted/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-muted-foreground">XP Total</span>
              <span className="font-extrabold text-base text-foreground tabular-nums">
                {xp} XP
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

      {/* KPIs */}
      <section aria-label="Resumo" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { id: "xp", icon: Sparkles, label: "XP acumulado", value: xp, suffix: " XP" },
          { id: "done", icon: CheckCircle2, label: "Exercícios resolvidos", value: completedEntries.length, suffix: "" },
          { id: "medals", icon: Award, label: "Medalhas", value: unlockedSet.size, suffix: ` / ${ACHIEVEMENTS.length}` },
          { id: "tracks", icon: Layers, label: "Trilhas exploradas", value: tracksStarted, suffix: ` / ${TRACKS.length}` },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.id}
              className="gb flex flex-col gap-4 rounded-2xl border border-border bg-card/85 p-5 backdrop-blur"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-3xl font-black tabular-nums tracking-tight text-foreground">
                  {kpi.value}
                  <span className="ml-1 text-sm font-semibold text-muted-foreground">{kpi.suffix}</span>
                </p>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">{kpi.label}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Heatmap de Constância (90 dias) */}
      <ActivityHeatmap
        dailyCounts={streak.dailyCounts}
        title="Sua constância nos últimos 12 meses"
      />

      {/* Mapa de Competências & Revisão Espaçada (SRS) */}
      <CompetencyMapCard />

      {/* Certificados Emitidos */}
      {certs.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Certificados de Autoridade ({certs.length})
            </h2>
            <Link
              href={portfolioHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Ver no portfólio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certs.map((cert) => {
              const trackObj = TRACKS.find((t) => t.slug === cert.trilha_slug);
              return (
                <Link
                  key={cert.codigo}
                  href={`/certificado/${cert.codigo}`}
                  className="group rounded-xl border border-border bg-card p-4 transition hover:border-brand-border hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <Badge variant="success" className="text-[11px]">
                      Nota {cert.nota_pct}%
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm font-bold text-foreground group-hover:text-brand transition">
                    {trackObj?.title ?? cert.trilha_slug}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Código: <span className="font-mono">{cert.codigo}</span> · {cert.carga_horaria}h
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Progresso por Trilha */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Desempenho por Trilha
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((track) => {
            const total = TRACK_TOTALS[track.slug] ?? 20;
            const done = getTrackCompletedCount(track.slug);
            const pct = Math.min(100, Math.round((done / total) * 100));
            return (
              <SpotlightCard
                key={track.slug}
                className="scroll-reveal-card rounded-xl p-4"
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <Progress
                    variant="circular"
                    value={pct}
                    size="md"
                    tone={pct === 100 ? "success" : "primary"}
                    showValue
                  />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{track.title}</h3>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {done} de {total} exercícios
                    </p>
                  </div>
                  <Link
                    href={`/trilha/${track.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                  >
                    Abrir trilha
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Favoritos para Revisão & Anotações Pessoais */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="default" radius="xl" className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-foreground">
              <Bookmark className="h-4 w-4 text-amber-500" />
              Exercícios Salvos para Revisão
            </h2>
            <Badge variant="neutral" className="px-2 py-0.5 text-xs">
              {bookmarks.length}
            </Badge>
          </div>
          {bookmarks.length === 0 ? (
            <p className="text-xs text-muted-foreground py-3">
              Clique no ícone de marcador em qualquer exercício para salvá-lo aqui para revisão rápida.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {bookmarks.slice(0, 8).map((key) => {
                const [tSlug, exSlug] = key.split(":");
                return (
                  <Link
                    key={key}
                    href={`/trilha/${tSlug}/${exSlug}`}
                    className="flex items-center justify-between gap-2 py-2.5 text-xs sm:text-sm hover:text-brand transition"
                  >
                    <span className="font-medium text-foreground">
                      {tSlug?.toUpperCase()} · {exSlug?.toUpperCase()}
                    </span>
                    <span className="text-xs font-semibold text-brand">Revisar →</span>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>

        <Card variant="default" radius="xl" className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-foreground">
              <StickyNote className="h-4 w-4 text-brand" />
              Suas Anotações de Estudo
            </h2>
            <Badge variant="neutral" className="px-2 py-0.5 text-xs">
              {notesList.length}
            </Badge>
          </div>
          {notesList.length === 0 ? (
            <p className="text-xs text-muted-foreground py-3">
              Escreva resumos na aba &quot;Minhas Notas&quot; dentro dos exercícios e consulte tudo aqui.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {notesList.map((note) => (
                <Link
                  key={note.key}
                  href={`/trilha/${note.trilhaSlug}/${note.exercicioSlug}`}
                  className="block rounded-lg border border-border bg-surface p-3 hover:border-brand transition"
                >
                  <p className="text-xs font-bold text-brand truncate">
                    {note.exercicioTitulo}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    {note.content}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Galeria de Conquistas */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Conquistas & Medalhas
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Desbloqueie medalhas conforme avança nos desafios práticos.
            </p>
          </div>
          <Badge variant="primary" className="px-2.5 py-1 text-xs">
            {unlockedSet.size}/{ACHIEVEMENTS.length}
          </Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedSet.has(ach.id);
            const Icon = ICON_MAP[ach.iconName] ?? Award;
            return (
              <SpotlightCard
                key={ach.id}
                className={`scroll-reveal-card group rounded-xl p-4 ${
                  unlocked
                    ? "border-brand-border bg-brand-soft/20"
                    : "opacity-65 bg-surface-muted/30"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`tech-spring-hover flex h-9 w-9 items-center justify-center rounded-xl border group-hover:scale-105 ${
                        unlocked
                          ? "bg-brand text-brand-foreground border-brand shadow-xs"
                          : "bg-surface-muted text-muted-foreground border-border"
                      }`}
                    >
                      {unlocked ? <Icon className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </span>
                    <Badge
                      variant={unlocked ? "success" : "neutral"}
                      className="px-2 py-0.5 text-[10px]"
                    >
                      {unlocked ? "Desbloqueada" : `+${ach.xpBonus} XP`}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{ach.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {ach.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Preferências, Backup & Histórico Recente */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="default" radius="xl" className="p-5 space-y-5">
          <div className="space-y-3">
            <div>
              <h2 className="text-base font-bold text-foreground">Aparência do Sistema</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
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

          <div className="pt-4 border-t border-border space-y-2.5">
            <div>
              <h3 className="text-sm font-bold text-foreground">Backup Local (.json)</h3>
              <p className="text-xs text-muted-foreground">
                Exporte ou restaure seu progresso, notas e favoritos.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="h-3.5 w-3.5" />}
                onClick={handleDownloadBackup}
              >
                Exportar
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Upload className="h-3.5 w-3.5" />}
                onClick={() => fileInputRef.current?.click()}
              >
                Importar
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleUploadBackup}
                className="hidden"
              />
            </div>
          </div>
        </Card>

        <Card variant="default" radius="xl" className="p-5 lg:col-span-2 space-y-3">
          <h2 className="text-base font-bold text-foreground">
            Últimos Exercícios Concluídos
          </h2>
          {completedEntries.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4">
              Você ainda não concluiu nenhum exercício. Escolha uma trilha e comece agora!
            </p>
          ) : (
            <div className="divide-y divide-border">
              {completedEntries.slice(0, 6).map((item) => (
                <Link
                  key={`${item.trilha_slug}:${item.exercicio_slug}`}
                  href={`/trilha/${item.trilha_slug}/${item.exercicio_slug}`}
                  className="flex items-center justify-between gap-3 py-2.5 hover:text-brand transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    <span className="truncate text-xs sm:text-sm font-medium text-foreground">
                      {item.trilha_slug.toUpperCase()} · {item.exercicio_slug.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-brand shrink-0">Revisar →</span>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}