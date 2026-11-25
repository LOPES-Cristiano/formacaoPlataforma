"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  BookOpen,
  Briefcase,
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

const MAIN_NAV = [
  { href: "/", label: "Trilhas", icon: Compass },
  { href: "/diagnostico", label: "Diagnóstico", icon: Target },
  { href: "/desafios", label: "Desafios", icon: Puzzle },
  { href: "/lab", label: "Lab Pro", icon: Briefcase },
  { href: "/playground", label: "Playground", icon: Terminal },
  { href: "/ranking", label: "Ranking", icon: Trophy },
  { href: "/comunidade", label: "Comunidade", icon: Users },
];

const TRACK_SHORTCUTS = [
  { href: "/trilha/introducao", label: "Etapa 0 — Introdução", badge: "12 aulas" },
  { href: "/trilha/git-github", label: "Git & GitHub", badge: "8 labs" },
  { href: "/trilha/http-apis", label: "HTTP & APIs", badge: "8 labs" },
  { href: "/trilha/spring-boot", label: "Spring Boot", badge: "10 proj" },
  { href: "/trilha/react-nextjs", label: "React & Next.js", badge: "10 proj" },
  { href: "/trilha/java", label: "Java 25", badge: "60 ex" },
  { href: "/trilha/js", label: "JavaScript", badge: "60 ex" },
  { href: "/trilha/html-css", label: "HTML5 & CSS3", badge: "30 ex" },
  { href: "/trilha/web", label: "Web Completo", badge: "35 ex" },
  { href: "/trilha/mysql", label: "MySQL", badge: "50 ex" },
  { href: "/trilha/postgresql", label: "PostgreSQL", badge: "50 ex" },
  { href: "/trilha/oracle", label: "Oracle SQL", badge: "50 ex" },
  { href: "/trilha/linux-terminal", label: "Linux & Bash", badge: "30 ex" },
  { href: "/trilha/devops", label: "DevOps", badge: "30 ex" },
  { href: "/trilha/seguranca", label: "Segurança", badge: "30 ex" },
  { href: "/trilha/system-design", label: "System Design", badge: "12 aulas" },
];

export function Header() {
  const pathname = usePathname();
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

  const commandItems = useMemo<CommandItem[]>(() => {
    const baseItems: CommandItem[] = [
      {
        id: "nav-home",
        label: "Início & Trilhas",
        description: "Visão geral das trilhas práticas e seu progresso",
        icon: Compass,
        href: "/",
        group: "Navegação",
      },
      {
        id: "nav-roadmap",
        label: "Mapa de Estudos Full-Stack",
        description: "Ordem recomendada do HTML/CSS ao Java 25 Backend",
        icon: MapIcon,
        href: "/roadmap",
        group: "Navegação",
      },
      {
        id: "nav-cola",
        label: "Cola Dev (Guia Rápido de Sintaxe)",
        description: "Exemplos prontos de Java 25, JS, Flexbox, Grid e DOM",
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
      <header className="sticky top-0 z-40 h-16 px-2 py-2 sm:px-4 text-header-foreground">
        <div className="mx-auto flex h-full w-full max-w-[1480px] items-center justify-between gap-2 sm:gap-4 rounded-2xl border border-header-border/80 bg-header/75 px-3 sm:px-4 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150 transition-colors">
          {/* Brand + Desktop Nav */}
          <div className="flex min-w-0 items-center gap-2.5 lg:gap-6">
            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2 font-semibold text-foreground hover:opacity-95 transition"
            >
              <span className="tech-spring-hover flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-[color-mix(in_oklab,var(--brand)_55%,#0ea5e9)] text-brand-foreground shadow-[0_4px_14px_-4px_var(--brand)] group-hover:scale-105 group-hover:-rotate-3">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-bold tracking-tight">Formação Dev</span>
            </Link>

            <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
              {MAIN_NAV.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/" || pathname.startsWith("/trilha")
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-brand-soft-foreground font-semibold"
                        : "text-muted-foreground hover:bg-surface-hover/70 hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-nav"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl border border-brand-border bg-brand-soft shadow-[0_0_18px_-6px_var(--brand)]"
                      />
                    )}
                    <Icon className="relative z-[1] h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-[1]">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls: Command Search, Notifications, ThemeToggle, Profile, Mobile Burger */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div className="hidden sm:block">
              <CommandMenu
                items={commandItems}
                triggerLabel="Buscar exercício..."
                placeholder="Digite o nome de uma trilha, exercício (ex: ex01) ou página..."
                recentStorageKey="formacao_recent_search"
              />
            </div>

            {/* Pomodoro Focus Timer */}
            <FocusTimerPopover />

            {/* Notification Bell (Lopes UI) */}
            <NotificationBell
              notifications={notifications}
              onMarkRead={markNotificationRead}
              onMarkAllRead={markAllNotificationsRead}
              onDismiss={dismissNotification}
              onNotificationClick={(n) => {
                if (n.href) router.push(n.href);
              }}
            />

            {/* Theme Toggle (Lopes UI) */}
            <ThemeToggle />

            {/* Desktop User / Login */}
            <div className="hidden md:flex items-center gap-2 pl-1">
              {loading ? (
                <div className="h-8 w-[84px] animate-pulse rounded-lg bg-surface-muted" />
              ) : isAuthenticated && perfil ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/perfil"
                    className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-surface-hover transition"
                  >
                    <Avatar
                      src={perfil.avatar_url ?? undefined}
                      name={displayName}
                      size="sm"
                    />
                    <div className="hidden xl:flex flex-col text-left leading-tight">
                      <span className="max-w-[120px] truncate text-xs font-semibold text-foreground">
                        {displayName}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Nv. {levelInfo.level} · {levelInfo.title}
                      </span>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    square
                    tooltip="Sair da conta"
                    tooltipPosition="bottom"
                    aria-label="Sair da conta"
                    onClick={logout}
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="brand"
                  size="sm"
                  leftIcon={<LogIn className="h-3.5 w-3.5" />}
                  onClick={() => router.push("/login")}
                >
                  Entrar
                </Button>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-hover transition lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (Lopes UI) */}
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
              <Badge variant="primary" className="shrink-0 px-2.5 py-1 text-xs">
                {xp} XP
              </Badge>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Progresso para o próximo nível</span>
                <span>{levelInfo.progressPct}%</span>
              </div>
              <Progress value={levelInfo.progressPct} size="sm" tone="primary" />
            </div>
          </div>

          {/* Mobile Quick Search */}
          <div className="sm:hidden">
            <CommandMenu
              items={commandItems}
              triggerLabel="Pesquisar trilha ou exercício..."
              placeholder="Ex.: Java, Flexbox, ex05..."
              className="w-full"
            />
          </div>

          {/* Main Navigation */}
          <div className="space-y-1">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Menu Principal
            </p>
            <nav aria-label="Menu mobile" className="flex flex-col gap-1">
              {MAIN_NAV.map((item) => {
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
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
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

          {/* Tracks Direct Shortcuts */}
          <div className="space-y-1.5">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Trilhas Práticas
            </p>
            <div className="grid grid-cols-1 gap-1">
              {TRACK_SHORTCUTS.map((t) => {
                const active = pathname.startsWith(t.href);
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "bg-brand-soft text-brand-soft-foreground border border-brand-border"
                        : "text-muted-foreground hover:bg-surface-hover hover:text-foreground border border-transparent"
                    }`}
                  >
                    <span>{t.label}</span>
                    <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
                      {t.badge}
                    </Badge>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Theme Switcher (3-state in settings drawer per Modern Web Guidance) */}
          <div className="space-y-2 pt-2 border-t border-border">
            <p className="px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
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
