"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast, type NotificationItem, type NotificationType } from "lopes-ui";
import { createClient } from "@/lib/supabase/client";
import { ACHIEVEMENTS, getLevelInfo } from "@/lib/gamification";

export interface PerfilUsuario {
  id: string;
  github_usuario: string | null;
  nome_completo: string | null;
  avatar_url: string | null;
  xp: number;
}

export interface ProgressoItem {
  trilha_slug: string;
  exercicio_slug: string;
  situacao: "em_andamento" | "concluido";
  quiz_aprovado: boolean;
  tentativas: number;
  codigo_enviado?: string | null;
  data_conclusao?: string | null;
}

export interface StudyNoteItem {
  key: string;
  trilhaSlug: string;
  exercicioSlug: string;
  exercicioTitulo: string;
  content: string;
  updatedAt: string;
}

interface SaveProgressInput {
  trilhaSlug: string;
  exercicioSlug: string;
  exercicioTitulo?: string;
  codigoEnviado?: string;
  quizAprovado?: boolean;
  concluir?: boolean;
  silent?: boolean;
}

interface PlatformContextValue {
  loading: boolean;
  isAuthenticated: boolean;
  perfil: PerfilUsuario | null;
  xp: number;
  progressMap: Record<string, ProgressoItem>;
  unlockedAchievements: string[];
  notifications: NotificationItem[];
  hasExecutedCode: boolean;
  bookmarks: string[];
  notesMap: Record<string, StudyNoteItem>;
  solvedChallenges: Record<string, number>;
  getExerciseProgress: (trilhaSlug: string, exercicioSlug: string) => ProgressoItem | undefined;
  getTrackCompletedCount: (trilhaSlug: string) => number;
  saveExerciseProgress: (input: SaveProgressInput) => Promise<{ xpGanho: number }>;
  recordCodeExecution: (trilhaSlug: string, exercicioSlug: string, code: string) => void;
  isBookmarked: (trilhaSlug: string, exercicioSlug: string) => boolean;
  toggleBookmark: (trilhaSlug: string, exercicioSlug: string, titulo?: string) => void;
  getExerciseNote: (trilhaSlug: string, exercicioSlug: string) => string;
  saveExerciseNote: (
    trilhaSlug: string,
    exercicioSlug: string,
    exercicioTitulo: string,
    content: string
  ) => void;
  markChallengeSolved: (
    challengeId: string,
    selectedIndex: number,
    xpReward: number
  ) => boolean;
  awardFocusSessionXp: (minutes: number, silent?: boolean) => void;
  exportBackupJson: () => string;
  importBackupJson: (rawJson: string) => boolean;
  addNotification: (item: {
    title: string;
    description?: string;
    type?: NotificationType;
    href?: string;
  }) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  logout: () => Promise<void>;
  updateDisplayName: (name: string) => Promise<boolean>;
}

const GUEST_PROGRESS_KEY = "formacao_guest_progress_v1";
const GUEST_XP_KEY = "formacao_guest_xp_v1";
const GUEST_NAME_KEY = "formacao_guest_name_v1";
const LOCAL_NOTIF_KEY = "formacao_notifications_v1";
const LOCAL_ACHIEVEMENTS_KEY = "formacao_achievements_v1";
const LOCAL_EXEC_KEY = "formacao_executed_once_v1";
const LOCAL_BOOKMARKS_KEY = "formacao_bookmarks_v1";
const LOCAL_NOTES_KEY = "formacao_notes_v1";
const LOCAL_CHALLENGES_KEY = "formacao_solved_challenges_v1";

function makeKey(trilhaSlug: string, exercicioSlug: string) {
  return `${trilhaSlug}:${exercicioSlug}`;
}

function readJsonStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
  const [guestXp, setGuestXp] = useState(0);
  const [progressMap, setProgressMap] = useState<Record<string, ProgressoItem>>({});
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [hasExecutedCode, setHasExecutedCode] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [notesMap, setNotesMap] = useState<Record<string, StudyNoteItem>>({});
  const [solvedChallenges, setSolvedChallenges] = useState<Record<string, number>>({});

  const unlockedRef = useRef<Set<string>>(new Set());

  const xp = perfil ? perfil.xp : guestXp;
  const isAuthenticated = Boolean(perfil);

  const pushLocalNotification = useCallback(
    (
      item: {
        id?: string;
        title: string;
        description?: string;
        type?: NotificationType;
        href?: string;
        timestamp?: string;
        read?: boolean;
      },
      syncRemote = true
    ) => {
      const newNotif: NotificationItem = {
        id: item.id ?? `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: item.title,
        description: item.description,
        type: item.type ?? "info",
        href: item.href,
        timestamp: item.timestamp ?? new Date().toISOString(),
        read: item.read ?? false,
      };

      setNotifications((prev) => {
        const next = [newNotif, ...prev.filter((n) => n.id !== newNotif.id)].slice(0, 40);
        writeJsonStorage(LOCAL_NOTIF_KEY, next);
        return next;
      });

      if (syncRemote && perfil) {
        fetch("/api/notificacoes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            acao: "criar",
            titulo: newNotif.title,
            descricao: newNotif.description,
            tipo: newNotif.type,
            href: newNotif.href,
          }),
        }).catch(() => {});
      }
    },
    [perfil]
  );

  // Hidratação inicial (Supabase ou Visitante Local)
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const savedExec = readJsonStorage<boolean>(LOCAL_EXEC_KEY, false);
      const savedAch = readJsonStorage<string[]>(LOCAL_ACHIEVEMENTS_KEY, []);
      const savedNotifs = readJsonStorage<NotificationItem[] | null>(LOCAL_NOTIF_KEY, null);
      const localProgress = readJsonStorage<Record<string, ProgressoItem>>(GUEST_PROGRESS_KEY, {});
      const localXp = readJsonStorage<number>(GUEST_XP_KEY, 0);
      const savedBookmarks = readJsonStorage<string[]>(LOCAL_BOOKMARKS_KEY, []);
      const savedNotes = readJsonStorage<Record<string, StudyNoteItem>>(LOCAL_NOTES_KEY, {});
      const savedChallenges = readJsonStorage<Record<string, number>>(LOCAL_CHALLENGES_KEY, {});

      unlockedRef.current = new Set(savedAch);
      if (active) {
        setHasExecutedCode(savedExec);
        setUnlockedAchievements(savedAch);
        setBookmarks(savedBookmarks);
        setNotesMap(savedNotes);
        setSolvedChallenges(savedChallenges);
      }

      const defaultWelcome: NotificationItem[] =
        savedNotifs && savedNotifs.length > 0
          ? savedNotifs
          : [
              {
                id: "welcome-formacao-dev",
                title: "Bem-vindo à Formação Dev!",
                description:
                  "Dica: pressione Ctrl+K para buscar qualquer exercício ou Ctrl+Enter no editor para executar.",
                type: "info",
                href: "/roadmap",
                timestamp: new Date().toISOString(),
                read: false,
              },
            ];

      if (!savedNotifs) {
        writeJsonStorage(LOCAL_NOTIF_KEY, defaultWelcome);
      }

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!active) return;

        if (user) {
          const [{ data: perfilRow }, progRes, notifRes] = await Promise.all([
            supabase
              .from("perfil")
              .select("id, github_usuario, nome_completo, avatar_url, xp")
              .eq("id", user.id)
              .maybeSingle(),
            fetch("/api/progresso")
              .then((r) => r.json())
              .catch(() => ({ progresso: [] })),
            fetch("/api/notificacoes")
              .then((r) => r.json())
              .catch(() => ({ notificacoes: [] })),
          ]);

          if (!active) return;

          const resolvedPerfil: PerfilUsuario = perfilRow ?? {
            id: user.id,
            github_usuario: user.user_metadata?.user_name ?? null,
            nome_completo:
              user.user_metadata?.full_name ??
              user.user_metadata?.name ??
              user.email?.split("@")[0] ??
              "Aluno",
            avatar_url: user.user_metadata?.avatar_url ?? null,
            xp: 0,
          };

          const mergedMap: Record<string, ProgressoItem> = { ...localProgress };
          for (const row of (progRes.progresso ?? []) as ProgressoItem[]) {
            mergedMap[makeKey(row.trilha_slug, row.exercicio_slug)] = row;
          }

          const remoteNotifs: NotificationItem[] = (notifRes.notificacoes ?? []).map(
            (n: {
              id: string;
              titulo: string;
              descricao?: string | null;
              tipo?: NotificationType;
              href?: string | null;
              lida?: boolean;
              data_cadastro: string;
            }) => ({
              id: n.id,
              title: n.titulo,
              description: n.descricao ?? undefined,
              type: n.tipo ?? "info",
              href: n.href ?? undefined,
              read: Boolean(n.lida),
              timestamp: n.data_cadastro,
            })
          );

          const finalNotifs = remoteNotifs.length > 0 ? remoteNotifs : defaultWelcome;

          setPerfil(resolvedPerfil);
          setProgressMap(mergedMap);
          setNotifications(finalNotifs);
        } else {
          setPerfil(null);
          setGuestXp(localXp);
          setProgressMap(localProgress);
          setNotifications(defaultWelcome);
        }
      } catch {
        if (active) {
          setPerfil(null);
          setGuestXp(localXp);
          setProgressMap(localProgress);
          setNotifications(defaultWelcome);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    hydrate();
    return () => {
      active = false;
    };
  }, [supabase]);

  const evaluateAchievements = useCallback(
    (
      nextMap: Record<string, ProgressoItem>,
      nextXp: number,
      executedFlag: boolean
    ): number => {
      const values = Object.values(nextMap);
      const completedItems = values.filter((v) => v.situacao === "concluido");
      const tracksWithCompletion = new Set(completedItems.map((v) => v.trilha_slug));

      const stats = {
        completedCount: completedItems.length,
        tracksStartedCount: tracksWithCompletion.size,
        tracksCompletedCount: 0,
        xp: nextXp,
        hasExecutedCode: executedFlag,
      };

      let bonusEarned = 0;
      const newlyUnlocked: string[] = [];

      for (const ach of ACHIEVEMENTS) {
        if (!unlockedRef.current.has(ach.id) && ach.check(stats)) {
          unlockedRef.current.add(ach.id);
          newlyUnlocked.push(ach.id);
          bonusEarned += ach.xpBonus;

          toast.success(`Conquista desbloqueada: ${ach.title}!`, {
            description: `${ach.description} (+${ach.xpBonus} XP)`,
            closeButton: true,
          });

          pushLocalNotification({
            title: `Conquista: ${ach.title} (+${ach.xpBonus} XP)`,
            description: ach.description,
            type: "success",
            href: "/perfil",
          });
        }
      }

      if (newlyUnlocked.length > 0) {
        const allIds = Array.from(unlockedRef.current);
        setUnlockedAchievements(allIds);
        writeJsonStorage(LOCAL_ACHIEVEMENTS_KEY, allIds);
      }

      return bonusEarned;
    },
    [pushLocalNotification]
  );

  const recordCodeExecution = useCallback(
    (trilhaSlug: string, exercicioSlug: string, code: string) => {
      if (!hasExecutedCode) {
        setHasExecutedCode(true);
        writeJsonStorage(LOCAL_EXEC_KEY, true);
      }

      const key = makeKey(trilhaSlug, exercicioSlug);
      const current = progressMap[key];
      const updated: ProgressoItem = {
        trilha_slug: trilhaSlug,
        exercicio_slug: exercicioSlug,
        situacao: current?.situacao ?? "em_andamento",
        quiz_aprovado: current?.quiz_aprovado ?? false,
        tentativas: (current?.tentativas ?? 0) + 1,
        codigo_enviado: code,
        data_conclusao: current?.data_conclusao ?? null,
      };
      const next = { ...progressMap, [key]: updated };
      setProgressMap(next);
      writeJsonStorage(GUEST_PROGRESS_KEY, next);

      const bonus = evaluateAchievements(next, xp, true);
      if (bonus > 0) {
        if (perfil) {
          setPerfil((p) => (p ? { ...p, xp: p.xp + bonus } : p));
          fetch("/api/progresso", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              trilha_slug: trilhaSlug,
              exercicio_slug: exercicioSlug,
              codigo_enviado: code,
              xp_bonus: bonus,
            }),
          }).catch(() => {});
        } else {
          const nextGuest = guestXp + bonus;
          setGuestXp(nextGuest);
          writeJsonStorage(GUEST_XP_KEY, nextGuest);
        }
      }
    },
    [evaluateAchievements, guestXp, hasExecutedCode, perfil, progressMap, xp]
  );

  const saveExerciseProgress = useCallback(
    async ({
      trilhaSlug,
      exercicioSlug,
      exercicioTitulo,
      codigoEnviado,
      quizAprovado,
      concluir,
      silent = false,
    }: SaveProgressInput): Promise<{ xpGanho: number }> => {
      const key = makeKey(trilhaSlug, exercicioSlug);
      const anterior = progressMap[key];
      const jaConcluido = anterior?.situacao === "concluido";
      const vaiConcluir = Boolean(concluir) || jaConcluido;
      const prevLevel = getLevelInfo(xp).level;

      const novoItem: ProgressoItem = {
        trilha_slug: trilhaSlug,
        exercicio_slug: exercicioSlug,
        situacao: vaiConcluir ? "concluido" : "em_andamento",
        quiz_aprovado: quizAprovado ?? anterior?.quiz_aprovado ?? false,
        tentativas: (anterior?.tentativas ?? 0) + 1,
        codigo_enviado:
          codigoEnviado !== undefined ? codigoEnviado : (anterior?.codigo_enviado ?? null),
        data_conclusao:
          vaiConcluir && !jaConcluido
            ? new Date().toISOString()
            : (anterior?.data_conclusao ?? null),
      };

      const nextMap = { ...progressMap, [key]: novoItem };
      setProgressMap(nextMap);
      writeJsonStorage(GUEST_PROGRESS_KEY, nextMap);

      const baseXpGain = vaiConcluir && !jaConcluido ? 25 : 0;
      const bonusXp = evaluateAchievements(nextMap, xp + baseXpGain, hasExecutedCode);
      const totalGain = baseXpGain + bonusXp;
      const novoXpCalculado = xp + totalGain;

      if (perfil) {
        try {
          const res = await fetch("/api/progresso", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              trilha_slug: trilhaSlug,
              exercicio_slug: exercicioSlug,
              codigo_enviado: codigoEnviado,
              quiz_aprovado: quizAprovado,
              concluir,
              xp_bonus: bonusXp,
            }),
          });
          const data = await res.json();
          const finalXp =
            typeof data.xpTotal === "number" ? data.xpTotal : novoXpCalculado;
          setPerfil((prev) => (prev ? { ...prev, xp: finalXp } : prev));
        } catch {
          setPerfil((prev) => (prev ? { ...prev, xp: novoXpCalculado } : prev));
        }
      } else if (totalGain > 0) {
        setGuestXp(novoXpCalculado);
        writeJsonStorage(GUEST_XP_KEY, novoXpCalculado);
      }

      const nextLevelInfo = getLevelInfo(novoXpCalculado);
      if (nextLevelInfo.level > prevLevel) {
        toast.success(`Subiu para o Nível ${nextLevelInfo.level}: ${nextLevelInfo.title}!`, {
          description: `Você agora acumula ${novoXpCalculado} XP na plataforma.`,
          closeButton: true,
        });
        pushLocalNotification({
          title: `Novo Nível: ${nextLevelInfo.title}!`,
          description: `Parabéns! Você alcançou o Nível ${nextLevelInfo.level} com ${novoXpCalculado} XP.`,
          type: "warning",
          href: "/perfil",
        });
      } else if (!silent && vaiConcluir && !jaConcluido) {
        const label = exercicioTitulo ?? exercicioSlug.toUpperCase();
        toast.success(`Exercício concluído! +${totalGain} XP`, {
          description: perfil
            ? `${label} foi salvo na sua conta e compartilhado com a comunidade.`
            : `${label} salvo neste dispositivo. Entre na sua conta para sincronizar na nuvem!`,
          closeButton: true,
        });
        pushLocalNotification({
          title: `Exercício concluído (+${totalGain} XP)`,
          description: label,
          type: "success",
          href: `/trilha/${trilhaSlug}/${exercicioSlug}`,
        });
      } else if (!silent && codigoEnviado !== undefined) {
        toast.success("Progresso atualizado!", {
          description: perfil
            ? "Seu código foi sincronizado na nuvem."
            : "Código salvo localmente neste navegador.",
        });
      }

      return { xpGanho: totalGain };
    },
    [evaluateAchievements, hasExecutedCode, perfil, progressMap, pushLocalNotification, xp]
  );

  const isBookmarked = useCallback(
    (trilhaSlug: string, exercicioSlug: string) =>
      bookmarks.includes(makeKey(trilhaSlug, exercicioSlug)),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    (trilhaSlug: string, exercicioSlug: string, titulo?: string) => {
      const key = makeKey(trilhaSlug, exercicioSlug);
      const exists = bookmarks.includes(key);
      const next = exists ? bookmarks.filter((k) => k !== key) : [key, ...bookmarks];
      setBookmarks(next);
      writeJsonStorage(LOCAL_BOOKMARKS_KEY, next);
      toast.info(
        exists ? "Removido dos favoritos" : "Salvo para revisão",
        titulo ? { description: titulo } : undefined
      );
    },
    [bookmarks]
  );

  const getExerciseNote = useCallback(
    (trilhaSlug: string, exercicioSlug: string) =>
      notesMap[makeKey(trilhaSlug, exercicioSlug)]?.content ?? "",
    [notesMap]
  );

  const saveExerciseNote = useCallback(
    (
      trilhaSlug: string,
      exercicioSlug: string,
      exercicioTitulo: string,
      content: string
    ) => {
      const key = makeKey(trilhaSlug, exercicioSlug);
      setNotesMap((prev) => {
        const trimmed = content.trim();
        const next = { ...prev };
        if (!trimmed) {
          delete next[key];
        } else {
          next[key] = {
            key,
            trilhaSlug,
            exercicioSlug,
            exercicioTitulo,
            content,
            updatedAt: new Date().toISOString(),
          };
        }
        writeJsonStorage(LOCAL_NOTES_KEY, next);
        return next;
      });
    },
    []
  );

  const awardFocusSessionXp = useCallback(
    (minutes: number, silent = false) => {
      const focusBonus = silent ? minutes : 15;
      const novoXp = xp + focusBonus;
      if (perfil) {
        setPerfil((p) => (p ? { ...p, xp: p.xp + focusBonus } : p));
      } else {
        setGuestXp(novoXp);
        writeJsonStorage(GUEST_XP_KEY, novoXp);
      }
      if (!silent) {
        toast.success(`Ciclo de foco concluído! +${focusBonus} XP`, {
          description: `Excelente concentração durante ${minutes} minutos de estudo.`,
          closeButton: true,
        });
        pushLocalNotification({
          title: `Sessão Pomodoro concluída (+${focusBonus} XP)`,
          description: `${minutes} minutos de estudo focado completados.`,
          type: "success",
          href: "/perfil",
        });
      }
    },
    [perfil, pushLocalNotification, xp]
  );

  const markChallengeSolved = useCallback(
    (challengeId: string, selectedIndex: number, xpReward: number): boolean => {
      if (solvedChallenges[challengeId] !== undefined) {
        return false;
      }
      const next = { ...solvedChallenges, [challengeId]: selectedIndex };
      setSolvedChallenges(next);
      writeJsonStorage(LOCAL_CHALLENGES_KEY, next);
      awardFocusSessionXp(xpReward, true);
      return true;
    },
    [awardFocusSessionXp, solvedChallenges]
  );

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        xp,
        progressMap,
        bookmarks,
        notesMap,
        solvedChallenges,
        unlockedAchievements,
      },
      null,
      2
    );
  }, [bookmarks, notesMap, progressMap, solvedChallenges, unlockedAchievements, xp]);

  const importBackupJson = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as {
        xp?: number;
        progressMap?: Record<string, ProgressoItem>;
        bookmarks?: string[];
        notesMap?: Record<string, StudyNoteItem>;
        solvedChallenges?: Record<string, number>;
        unlockedAchievements?: string[];
      };
      if (!parsed || typeof parsed !== "object") return false;
      if (parsed.progressMap) {
        setProgressMap(parsed.progressMap);
        writeJsonStorage(GUEST_PROGRESS_KEY, parsed.progressMap);
      }
      if (typeof parsed.xp === "number" && !perfil) {
        setGuestXp(parsed.xp);
        writeJsonStorage(GUEST_XP_KEY, parsed.xp);
      }
      if (Array.isArray(parsed.bookmarks)) {
        setBookmarks(parsed.bookmarks);
        writeJsonStorage(LOCAL_BOOKMARKS_KEY, parsed.bookmarks);
      }
      if (parsed.notesMap) {
        setNotesMap(parsed.notesMap);
        writeJsonStorage(LOCAL_NOTES_KEY, parsed.notesMap);
      }
      if (parsed.solvedChallenges && typeof parsed.solvedChallenges === "object") {
        setSolvedChallenges(parsed.solvedChallenges);
        writeJsonStorage(LOCAL_CHALLENGES_KEY, parsed.solvedChallenges);
      }
      if (Array.isArray(parsed.unlockedAchievements)) {
        unlockedRef.current = new Set(parsed.unlockedAchievements);
        setUnlockedAchievements(parsed.unlockedAchievements);
        writeJsonStorage(LOCAL_ACHIEVEMENTS_KEY, parsed.unlockedAchievements);
      }
      toast.success("Backup restaurado com sucesso!");
      return true;
    } catch {
      toast.error("Arquivo de backup inválido.");
      return false;
    }
  }, [perfil]);

  const getExerciseProgress = useCallback(
    (trilhaSlug: string, exercicioSlug: string) => progressMap[makeKey(trilhaSlug, exercicioSlug)],
    [progressMap]
  );

  const getTrackCompletedCount = useCallback(
    (trilhaSlug: string) =>
      Object.values(progressMap).filter(
        (p) => p.trilha_slug === trilhaSlug && p.situacao === "concluido"
      ).length,
    [progressMap]
  );

  const addNotification = useCallback(
    (item: { title: string; description?: string; type?: NotificationType; href?: string }) => {
      pushLocalNotification(item, true);
    },
    [pushLocalNotification]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      setNotifications((prev) => {
        const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
        writeJsonStorage(LOCAL_NOTIF_KEY, next);
        return next;
      });
      if (perfil) {
        fetch("/api/notificacoes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ acao: "marcar_lida", id }),
        }).catch(() => {});
      }
    },
    [perfil]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      writeJsonStorage(LOCAL_NOTIF_KEY, next);
      return next;
    });
    if (perfil) {
      fetch("/api/notificacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ acao: "marcar_todas_lidas" }),
      }).catch(() => {});
    }
  }, [perfil]);

  const dismissNotification = useCallback(
    (id: string) => {
      setNotifications((prev) => {
        const next = prev.filter((n) => n.id !== id);
        writeJsonStorage(LOCAL_NOTIF_KEY, next);
        return next;
      });
      if (perfil) {
        fetch("/api/notificacoes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ acao: "excluir", id }),
        }).catch(() => {});
      }
    },
    [perfil]
  );

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  }, [supabase]);

  const updateDisplayName = useCallback(
    async (rawName: string): Promise<boolean> => {
      const cleanName = rawName.trim().replace(/\s+/g, " ");
      if (cleanName.length < 2 || cleanName.length > 60) {
        toast.error("O nome deve ter entre 2 e 60 caracteres.");
        return false;
      }

      if (perfil) {
        const { error } = await supabase
          .from("perfil")
          .update({ nome_completo: cleanName })
          .eq("id", perfil.id);

        if (error) {
          toast.error("Não foi possível atualizar seu nome.");
          return false;
        }

        setPerfil((prev) => (prev ? { ...prev, nome_completo: cleanName } : prev));
        toast.success("Nome atualizado!");
        return true;
      }

      try {
        window.localStorage.setItem(GUEST_NAME_KEY, cleanName);
      } catch {
        // ignore
      }
      toast.success("Nome local atualizado!");
      return true;
    },
    [perfil, supabase]
  );

  const value = useMemo<PlatformContextValue>(
    () => ({
      loading,
      isAuthenticated,
      perfil,
      xp,
      progressMap,
      unlockedAchievements,
      notifications,
      hasExecutedCode,
      bookmarks,
      notesMap,
      solvedChallenges,
      getExerciseProgress,
      getTrackCompletedCount,
      saveExerciseProgress,
      recordCodeExecution,
      isBookmarked,
      toggleBookmark,
      getExerciseNote,
      saveExerciseNote,
      markChallengeSolved,
      awardFocusSessionXp,
      exportBackupJson,
      importBackupJson,
      addNotification,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      logout,
      updateDisplayName,
    }),
    [
      loading,
      isAuthenticated,
      perfil,
      xp,
      progressMap,
      unlockedAchievements,
      notifications,
      hasExecutedCode,
      bookmarks,
      notesMap,
      solvedChallenges,
      getExerciseProgress,
      getTrackCompletedCount,
      saveExerciseProgress,
      recordCodeExecution,
      isBookmarked,
      toggleBookmark,
      getExerciseNote,
      saveExerciseNote,
      markChallengeSolved,
      awardFocusSessionXp,
      exportBackupJson,
      importBackupJson,
      addNotification,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      logout,
      updateDisplayName,
    ]
  );

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error("usePlatform deve ser usado dentro de <PlatformProvider />");
  }
  return ctx;
}
