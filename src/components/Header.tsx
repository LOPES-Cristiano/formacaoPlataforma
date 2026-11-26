"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  ChevronRight,
  Code2,
  Compass,
  Laptop,
  Lightbulb,
  LogIn,
  LogOut,
  Map as MapIcon,
  Menu,
  Moon,
  Puzzle,
  Sun,
  Target,
  Terminal,
  Trophy,
  User,
  Users,
  Zap,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  CommandMenu,
  Drawer,
  NotificationBell,
  Progress,
  SegmentedControl,
  ThemeToggle,
  useTheme,
  type CommandItem,
} from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { getLevelInfo } from "@/lib/gamification";
import { FocusTimerPopover } from "@/components/FocusTimerPopover";
import type { Crumb } from "@/components/iso/IsoTopbar";
import s from "@/components/iso/IsoHome.module.css";

interface BuscaPayload {
  trilhas: { slug: string; title: string; description: string; badge: string }[];
  exercicios: {
    id: string;
    trackSlug: string;
    trackTitle: string;
    slug: string;
    number: number;
    title: string;
    href: string;
  }[];
  cola?: {
    id: string;
    track: string;
    category: string;
    title: string;
    summary: string;
    href: string;
  }[];
  conceitos?: {
    id: string;
    label: string;
    lessonTitle: string;
    beat: string;
    href: string;
  }[];
}

const DESKTOP_NAV = [
  {
    href: "/",
    label: "Trilhas",
    icon: Compass,
    match: (p: string) => p === "/" || p.startsWith("/trilha"),
  },
  {
    href: "/diagnostico",
    label: "Diagnóstico",
    icon: Target,
    match: (p: string) => p.startsWith("/diagnostico"),
  },
  {
    href: "/desafios",
    label: "Desafios",
    icon: Puzzle,
    match: (p: string) => p.startsWith("/desafios"),
  },
  {
    href: "/lab",
    label: "Lab Pro",
    icon: Briefcase,
    match: (p: string) => p.startsWith("/lab"),
  },
  {
    href: "/playground",
    label: "Playground",
    icon: Terminal,
    match: (p: string) => p.startsWith("/playground"),
  },
  {
    href: "/ranking",
    label: "Ranking",
    icon: Trophy,
    match: (p: string) => p.startsWith("/ranking"),
  },
  {
    href: "/comunidade",
    label: "Comunidade",
    icon: Users,
    match: (p: string) => p.startsWith("/comunidade"),
    wideOnly: true,
  },
];

const DRAWER_NAV = [
  { href: "/", label: "Trilhas", icon: Compass },
  { href: "/roadmap", label: "Roadmap", icon: MapIcon },
  { href: "/diagnostico", label: "Diagnóstico", icon: Target },
  { href: "/desafios", label: "Desafios", icon: Puzzle },
  { href: "/lab", label: "Lab Pro", icon: Briefcase },
  { href: "/playground", label: "Playground", icon: Terminal },
  { href: "/cola", label: "Cola Dev", icon: Lightbulb },
  { href: "/ranking", label: "Ranking", icon: Trophy },
  { href: "/comunidade", label: "Comunidade", icon: Users },
  { href: "/perfil", label: "Meu Painel", icon: User },
];

const TRACK_SHORTCUTS = [
  { href: "/trilha/introducao", label: "Etapa 0 — Introdução", badge: "12 aulas" },
  { href: "/trilha/git-github", label: "Git & GitHub", badge: "8 labs" },
  { href: "/trilha/http-apis", label: "HTTP & APIs", badge: "8 labs" },
  { href: "/trilha/java", label: "Java 25", badge: "90 ex" },
  { href: "/trilha/js", label: "JavaScript", badge: "84 ex" },
  { href: "/trilha/spring-boot", label: "Spring Boot", badge: "24 ex" },
  { href: "/trilha/react-nextjs", label: "React & Next.js", badge: "24 ex" },
  { href: "/trilha/html-css", label: "HTML5 & CSS3", badge: "30 ex" },
  { href: "/trilha/css-avancado", label: "CSS Avançado", badge: "30 ex" },
  { href: "/trilha/web", label: "Web Completo", badge: "35 ex" },
  { href: "/trilha/mysql", label: "MySQL", badge: "50 ex" },
  { href: "/trilha/postgresql", label: "PostgreSQL", badge: "50 ex" },
  { href: "/trilha/oracle", label: "Oracle SQL", badge: "50 ex" },
  { href: "/trilha/linux-terminal", label: "Linux & Bash", badge: "30 ex" },
  { href: "/trilha/devops", label: "DevOps", badge: "36 ex" },
  { href: "/trilha/seguranca", label: "Segurança", badge: "36 ex" },
  { href: "/trilha/system-design", label: "System Design", badge: "12 aulas" },
];

const TRACK_BREADCRUMB_LABELS: Record<string, string> = {
  introducao: "Introdução",
  "git-github": "Git & GitHub",
  "http-apis": "HTTP & APIs",
  "spring-boot": "Spring Boot",
  "react-nextjs": "React & Next.js",
  java: "Java 25",
  js: "JavaScript",
  "html-css": "HTML5 & CSS3",
  "css-avancado": "CSS Avançado",
  web: "Web Completo",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  oracle: "Oracle SQL",
  "linux-terminal": "Linux & Bash",
  devops: "DevOps",
  seguranca: "Segurança",
  "system-design": "System Design",
};

const STATIC_ROUTE_LABELS: Record<string, string> = {
  diagnostico: "Diagnóstico",
  roadmap: "Roadmap",
  desafios: "Desafios",
  lab: "Lab Pro",
  playground: "Playground",
  cola: "Cola Dev",
  ranking: "Ranking",
  comunidade: "Comunidade",
  perfil: "Meu Painel",
  login: "Entrar",
  "redefinir-senha": "Redefinir Senha",
  certificado: "Certificado",
};

function humanizeSegment(seg: string): string {
  const decoded = decodeURIComponent(seg);
  if (/^ex\d+$/i.test(decoded)) return decoded.toUpperCase();
  return decoded
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function buildBreadcrumbs(pathname: string): Crumb[] {
  if (!pathname || pathname === "/") {
    return [{ label: "Trilhas", href: "/" }];
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return [{ label: "Trilhas", href: "/" }];
  }

  const [first, second, third] = segments;

  if (first === "trilha") {
    const crumbs: Crumb[] = [{ label: "Trilhas", href: "/" }];
    if (!second) return crumbs;

    const trackLabel = TRACK_BREADCRUMB_LABELS[second] ?? humanizeSegment(second);
    const trackHref = `/trilha/${second}`;
    crumbs.push({ label: trackLabel, href: trackHref });

    if (!third) return crumbs;

    if (third === "modulo") {
      crumbs.push({ label: "Módulo", href: pathname });
    } else if (third === "prova") {
      crumbs.push({ label: "Prova Final", href: pathname });
    } else {
      crumbs.push({ label: third.toUpperCase(), href: pathname });
    }
    return crumbs;
  }

  if (first === "dev") {
    const crumbs: Crumb[] = [{ label: "Portfólio", href: "/ranking" }];
    if (second) {
      crumbs.push({ label: `@${decodeURIComponent(second)}`, href: pathname });
    }
    return crumbs;
  }

  const topLabel = STATIC_ROUTE_LABELS[first] ?? humanizeSegment(first);
  const topHref = `/${first}`;
  if (!second) {
    return [{ label: topLabel, href: topHref }];
  }

  return [
    { label: topLabel, href: topHref },
    { label: second.length <= 8 ? second.toUpperCase() : humanizeSegment(second), href: pathname },
  ];
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const { mode, setTheme, toggle } = useTheme();
  const {
    loading,
    isAuthenticated,
    perfil,
    xp,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
    logout,
  } = usePlatform();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buscaData, setBuscaData] = useState<BuscaPayload | null>(null);

  useEffect(() => {
    fetch("/api/busca")
      .then((r) => r.json())
      .then((d: BuscaPayload) => setBuscaData(d))
      .catch(() => {});
  }, []);

  const levelInfo = useMemo(() => getLevelInfo(xp), [xp]);
  const crumbs = useMemo(() => buildBreadcrumbs(pathname), [pathname]);

  const commandItems = useMemo<CommandItem[]>(() => {
    const baseItems: CommandItem[] = [
      {
        id: "nav-home",
        label: "Início & Trilhas",
        description: "Visão geral das 17 trilhas práticas e seu progresso",
        icon: Compass,
        href: "/",
        group: "Navegação",
      },
      {
        id: "nav-diagnostico",
        label: "Avaliação Diagnóstica",
        description: "Descubra sua trilha ideal em 2 minutos",
        icon: Target,
        href: "/diagnostico",
        group: "Navegação",
      },
      {
        id: "nav-roadmap",
        label: "Mapa de Estudos Full-Stack",
        description: "Ordem recomendada da Introdução ao Java 25, React e System Design",
        icon: MapIcon,
        href: "/roadmap",
        group: "Navegação",
      },
      {
        id: "nav-desafios",
        label: "Desafios Rápidos",
        description: "Treino curto de leitura de código e lógica valendo XP",
        icon: Puzzle,
        href: "/desafios",
        group: "Navegação",
      },
      {
        id: "nav-lab",
        label: "Laboratório Profissional (Lab Pro)",
        description: "Tickets reais de bugfix, segurança e performance",
        icon: Briefcase,
        href: "/lab",
        group: "Navegação",
      },
      {
        id: "nav-cola",
        label: "Cola Dev (Guia Rápido de Sintaxe)",
        description: "Exemplos prontos de Java 25, JS, SQL, Flexbox, Grid e DOM",
        icon: Lightbulb,
        href: "/cola",
        group: "Navegação",
      },
      {
        id: "nav-playground",
        label: "Playground Livre",
        description: "Teste códigos Java 25, Node.js ou HTML/CSS/JS livremente",
        icon: Terminal,
        href: "/playground",
        group: "Navegação",
      },
      {
        id: "nav-ranking",
        label: "Ranking & Pódio",
        description: "Veja os alunos com mais XP na plataforma",
        icon: Trophy,
        href: "/ranking",
        group: "Navegação",
      },
      {
        id: "nav-comunidade",
        label: "Resoluções da Comunidade",
        description: "Explore soluções reais enviadas por outros alunos",
        icon: Users,
        href: "/comunidade",
        group: "Navegação",
      },
      {
        id: "nav-perfil",
        label: "Meu Painel & Conquistas",
        description: "Veja seu nível, medalhas e histórico de estudos",
        icon: User,
        href: "/perfil",
        group: "Navegação",
      },
      {
        id: "nav-portfolio",
        label: "Meu Portfólio Público (/dev)",
        description: "Visualize seus certificados, heatmap e projetos entregues",
        icon: Trophy,
        href: `/dev/${perfil?.github_usuario || "local"}`,
        group: "Navegação",
      },
      {
        id: "action-theme",
        label: "Alternar Tema Claro / Escuro",
        description: "Muda imediatamente a aparência da plataforma",
        icon: Sun,
        onSelect: () => toggle(),
        group: "Preferências",
      },
    ];

    const trackItems: CommandItem[] = (buscaData?.trilhas ?? []).map((t) => ({
      id: `track-${t.slug}`,
      label: `Trilha: ${t.title}`,
      description: `${t.badge} · ${t.description}`,
      icon: BookOpen,
      href: `/trilha/${t.slug}`,
      group: "Trilhas",
      keywords: [t.slug, t.title],
    }));

    const exerciseItems: CommandItem[] = (buscaData?.exercicios ?? []).map((ex) => ({
      id: `ex-${ex.id}`,
      label: `${ex.title}`,
      description: `${ex.trackTitle} · ${ex.slug.toUpperCase()}`,
      icon: Code2,
      href: ex.href,
      group: `Exercícios — ${ex.trackTitle}`,
      keywords: [ex.trackSlug, ex.slug, `ex${ex.number}`, ex.trackTitle],
    }));

    const conceptItems: CommandItem[] = (buscaData?.conceitos ?? []).map((c) => ({
      id: `concept-${c.id}`,
      label: `${c.label} · ${c.lessonTitle}`,
      description: `System Design · ${c.beat}`,
      icon: Compass,
      href: c.href,
      group: "Conceitos — System Design",
      keywords: [c.label, c.lessonTitle, c.beat, "system-design", "arquitetura"],
    }));

    const colaItems: CommandItem[] = (buscaData?.cola ?? []).map((c) => ({
      id: `cola-${c.id}`,
      label: c.title,
      description: `Cola Dev · ${c.category} — ${c.summary}`,
      icon: Lightbulb,
      href: c.href,
      group: "Folhas de Cola (Sintaxe)",
      keywords: [c.track, c.category, c.title, "cola", "cheatsheet"],
    }));

    return [...baseItems, ...trackItems, ...conceptItems, ...colaItems, ...exerciseItems];
  }, [buscaData, perfil?.github_usuario, toggle]);

  const displayName =
    perfil?.nome_completo || perfil?.github_usuario || (isAuthenticated ? "Aluno" : "Visitante");

  return (
    <>
      <header
        className={`${s.root} ${s.topbar}`}
        style={{ flexDirection: "row", minHeight: "3.5rem", flex: "none" }}
      >
        {/* Brand */}
        <Link href="/" className={s.brand} aria-label="Formação Dev, início">
          <span className={s.brandMark} aria-hidden="true">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="hidden text-sm font-bold tracking-tight sm:inline">Formação Dev</span>
        </Link>

        {/* Smart Breadcrumbs */}
        <nav aria-label="Breadcrumbs" className={s.crumbs}>
          <ol className="m-0 flex min-w-0 flex-1 list-none items-center overflow-hidden p-0">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={`${c.label}-${i}`} className={`${s.crumb} ${last ? s.crumbLast : ""}`}>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" aria-hidden="true" />
                  {last ? (
                    <Link
                      href={c.href ?? pathname}
                      aria-current="page"
                      className={`${s.crumbLink} min-w-0 truncate`}
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <Link
                      href={c.href ?? "/"}
                      className={`${s.crumbLink} underline-offset-4 hover:underline focus-visible:underline`}
                    >
                      {c.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Desktop Navigation */}
        <nav aria-label="Navegação principal" className={s.topnav}>
          {DESKTOP_NAV.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            const linkEl = (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${s.topnavItem} ${active ? s.topnavOn : ""}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </Link>
            );
            if (item.wideOnly) {
              return (
                <span key={item.href} className="hidden 2xl:contents">
                  {linkEl}
                </span>
              );
            }
            return linkEl;
          })}
        </nav>

        {/* Right Controls: Search, Pomodoro, Notifications, XP Chip, Theme, Account, Mobile Burger */}
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden sm:block">
            <CommandMenu
              items={commandItems}
              triggerLabel="Buscar..."
              placeholder="Digite o nome de uma trilha, exercício (ex: ex01) ou página..."
              recentStorageKey="formacao_recent_search"
            />
          </div>

          <FocusTimerPopover />

          <NotificationBell
            notifications={notifications}
            onMarkRead={markNotificationRead}
            onMarkAllRead={markAllNotificationsRead}
            onDismiss={dismissNotification}
            onNotificationClick={(n) => {
              if (n.href) router.push(n.href);
            }}
          />

          <Link
            href="/perfil"
            className={s.xpChip}
            title={`Nível ${levelInfo.level} (${levelInfo.title}) · ${xp} XP`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              Nv {levelInfo.level} · <span className={s.muted}>{xp} XP</span>
            </span>
          </Link>

          <ThemeToggle />

          {/* Desktop User / Login */}
          <div className="hidden md:flex items-center gap-1.5">
            {loading ? (
              <span
                aria-hidden="true"
                className="inline-block h-[34px] w-[34px] animate-pulse rounded-[10px] border border-border bg-surface-muted"
              />
            ) : isAuthenticated && perfil ? (
              <>
                <Link
                  href="/perfil"
                  title={`${displayName} · Nv. ${levelInfo.level} (${levelInfo.title})`}
                  aria-label={`Meu painel (${displayName})`}
                  className="inline-flex h-[34px] items-center gap-2 rounded-[10px] border border-border bg-card px-1.5 hover:border-brand/50 transition"
                >
                  <Avatar
                    src={perfil.avatar_url ?? undefined}
                    name={displayName}
                    size="xs"
                  />
                  <span className="hidden 2xl:inline max-w-[96px] truncate pr-1 text-xs font-semibold text-foreground">
                    {displayName}
                  </span>
                </Link>
                <button
                  type="button"
                  title="Sair da conta"
                  aria-label="Sair da conta"
                  onClick={logout}
                  className={`${s.iconBtn} cursor-pointer`}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className={s.btnBrand}
                style={{ padding: "0.38rem 0.7rem", fontSize: "12.5px", borderRadius: "10px" }}
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Entrar
              </Link>
            )}
          </div>

          {/* Mobile Hamburger Button (shown whenever .topnav is hidden <1100px) */}
          <button
            type="button"
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className={`${s.iconBtn} min-[1100px]:hidden cursor-pointer`}
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        side="right"
        size="sm"
        title="Formação Dev"
        description="Navegação, trilhas e preferências"
        footer={
          isAuthenticated ? (
            <Button
              variant="danger-outline"
              fullWidth
              leftIcon={<LogOut className="h-4 w-4" />}
              onClick={() => {
                setMobileMenuOpen(false);
                logout();
              }}
            >
              Sair da conta
            </Button>
          ) : (
            <Button
              variant="brand"
              fullWidth
              leftIcon={<LogIn className="h-4 w-4" />}
              onClick={() => {
                setMobileMenuOpen(false);
                router.push("/login");
              }}
            >
              Entrar ou Criar Conta
            </Button>
          )
        }
      >
        <div className="space-y-6">
          {/* User Summary Card */}
          <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar
                  src={perfil?.avatar_url ?? undefined}
                  name={displayName}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Nível {levelInfo.level} · {levelInfo.title}
                  </p>
                </div>
              </div>
              <Badge variant="primary" className="shrink-0 px-2.5 py-1 font-mono text-xs tabular-nums">
                {xp} XP
              </Badge>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Progresso para o próximo nível</span>
                <span className="font-mono tabular-nums">{levelInfo.progressPct}%</span>
              </div>
              <Progress value={levelInfo.progressPct} size="sm" tone="primary" />
            </div>
          </div>

          {/* Mobile Quick Search */}
          <div className="sm:hidden">
            <CommandMenu
              items={commandItems}
              triggerLabel="Buscar..."
              placeholder="Ex.: Java, Flexbox, ex05..."
              className="w-full"
            />
          </div>

          {/* Main Navigation */}
          <div className="space-y-1">
            <p className="px-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
              Menu Principal
            </p>
            <nav aria-label="Menu mobile" className="flex flex-col gap-1">
              {DRAWER_NAV.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-brand-soft text-brand-soft-foreground font-semibold border border-brand-border"
                        : "text-foreground hover:bg-surface-hover border border-transparent"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Tracks Direct Shortcuts (17 tracks) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-2">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
                Trilhas Práticas
              </p>
              <span className="font-mono text-[10px] text-muted-foreground">17 trilhas</span>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {TRACK_SHORTCUTS.map((t) => {
                const active = pathname.startsWith(t.href);
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "bg-brand-soft text-brand-soft-foreground border border-brand-border font-semibold"
                        : "text-muted-foreground hover:bg-surface-hover hover:text-foreground border border-transparent"
                    }`}
                  >
                    <span>{t.label}</span>
                    <Badge variant="neutral" className="px-2 py-0.5 font-mono text-[10px]">
                      {t.badge}
                    </Badge>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Theme Switcher */}
          <div className="space-y-2 pt-2 border-t border-border">
            <p className="px-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
              Aparência (Tema)
            </p>
            <SegmentedControl
              fullWidth
              size="sm"
              value={mode}
              onChange={(val) => setTheme(val as "light" | "dark" | "system")}
              data={[
                { value: "light", label: "Claro", icon: <Sun className="h-3.5 w-3.5" /> },
                { value: "dark", label: "Escuro", icon: <Moon className="h-3.5 w-3.5" /> },
                { value: "system", label: "Auto", icon: <Laptop className="h-3.5 w-3.5" /> },
              ]}
            />
          </div>
        </div>
      </Drawer>
    </>
  );
}
