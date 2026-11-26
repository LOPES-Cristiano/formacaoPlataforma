"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Github,
  Lock,
  Mail,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Alert, Button } from "lopes-ui";
import { createClient } from "@/lib/supabase/client";
import {
  BZ,
  combinePresets,
  createCertificatePreset,
  createCoinStackPreset,
  createServerRackPreset,
  createTerminalPreset,
  IsometricShowcase,
  LIVE_FIT,
  makeScene,
  type Group,
  type IsometricShowcaseStep,
  type PartDef,
} from "@/components/iso";
import s from "@/components/iso/IsoHome.module.css";

type Mode = "signin" | "signup" | "forgot";
type SentKind = "signup" | "reset" | "unconfirmed";

const SHOWCASE_STEPS: readonly IsometricShowcaseStep[] = [
  {
    id: "sync",
    tag: "Sincronizar XP",
    title: "Sincronizar XP na Nuvem",
    caption:
      "Continue de onde parou em qualquer navegador. Seu código, ofensiva e XP ficam salvos automaticamente.",
  },
  {
    id: "podium",
    tag: "Subir no Pódio",
    title: "Subir no Pódio",
    caption:
      "Cada exercício aprovado empilha moedas de XP na sua conta e eleva sua posição no ranking geral.",
  },
  {
    id: "certs",
    tag: "Certificados",
    title: "Emitir Certificados Verificáveis",
    caption:
      "Conquiste certificados com código público de autenticidade e vitrine técnica em /dev/seu-usuario.",
  },
];

const authTerminal = createTerminalPreset({
  id: "auth-term",
  x: 152,
  y: 48,
  z: BZ,
  tone: "brand",
  label: "IDE",
  ariaLabel: "Console de código",
});

const authCloud = createServerRackPreset({
  id: "auth-cloud",
  x: 36,
  y: 48,
  z: BZ,
  tone: "mid",
  label: "SYNC",
  ariaLabel: "Servidor de sincronização em nuvem",
});

const authPodiumCoins = createCoinStackPreset({
  id: "auth-p1xp",
  x: 129,
  y: 84,
  z: BZ + 44,
  tone: "brand",
  label: "XP",
  ariaLabel: "Moedas de XP no topo do pódio",
  count: 4,
});

const authCertCoins = createCoinStackPreset({
  id: "auth-certxp",
  x: 48,
  y: 66,
  z: BZ,
  tone: "brand",
  label: "XP",
  ariaLabel: "Pilha de XP acumulada",
  count: 5,
});

const authCert = createCertificatePreset({
  id: "auth-cert",
  x: 152,
  y: 66,
  z: BZ,
  tone: "brand",
  ariaLabel: "Certificado verificável",
});

const AUTH_PODIUM_BLOCKS: PartDef[] = [
  {
    id: "auth-p2",
    kind: "slab",
    tone: "mid",
    r: 5,
    bevel: 1,
    label: "2º",
    labelSize: 10,
    ariaLabel: "Segundo lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "auth-p1",
    kind: "slab",
    tone: "brand",
    r: 6,
    bevel: 1.2,
    hatch: true,
    ariaLabel: "Primeiro lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "auth-p3",
    kind: "slab",
    tone: "warn",
    r: 5,
    bevel: 1,
    label: "3º",
    labelSize: 10,
    ariaLabel: "Terceiro lugar",
    enter: () => ({ h: 0 }),
  },
];

function buildAuthScene() {
  const step0: Group = {
    ...authCloud.pose({ active: true, delay: 0 }),
    ...authTerminal.pose({ typed: true, delay: 80 }),
  };

  const step1: Group = {
    "auth-p2": { x: 58, y: 131, w: 58, d: 58, z: BZ, h: 28, delay: 80 },
    "auth-p1": { x: 120, y: 75, w: 64, d: 64, z: BZ, h: 44, delay: 0 },
    "auth-p3": { x: 186, y: 23, w: 58, d: 58, z: BZ, h: 18, delay: 140 },
    ...authPodiumCoins.pose({ count: 4, delay: 180 }),
  };

  const step2: Group = {
    ...authCertCoins.pose({ count: 5, delay: 40 }),
    ...authCert.pose({ sealed: true, delay: 100 }),
  };

  return makeScene({
    parts: [
      ...combinePresets(authCloud, authTerminal, authPodiumCoins, authCertCoins, authCert),
      ...AUTH_PODIUM_BLOCKS,
    ],
    poses: [step0, step1, step2],
    wires: [
      {
        id: "w-cloud-sync",
        points: [
          [152, 92, BZ + 0.6],
          [130, 92, BZ + 0.6],
          [130, 86, BZ + 0.6],
          [112, 86, BZ + 0.6],
        ],
        steps: [0],
        tone: "brand",
      },
      {
        id: "w-cert-issue",
        points: [
          [94, 88, BZ + 0.6],
          [124, 88, BZ + 0.6],
          [152, 84, BZ + 0.6],
        ],
        steps: [2],
        tone: "ok",
      },
    ],
    callouts: [
      { id: "ac-1", part: "auth-cloud-chassis", text: "Nuvem sincronizada ✓", tone: "ok", steps: [0], stem: 26 },
      { id: "ac-2", part: "auth-term-screen", text: "Progresso salvo", tone: "brand", steps: [0], stem: 22 },
      { id: "ac-3", part: "auth-p1xp-coin3", text: "1º lugar · +XP", tone: "ok", steps: [1], stem: 22 },
      { id: "ac-4", part: "auth-p2", text: "Ranking ao vivo", tone: "brand", steps: [1], stem: 18 },
      { id: "ac-5", part: "auth-cert-seal", text: "Selo verificável ✓", tone: "ok", steps: [2], stem: 24 },
      { id: "ac-6", part: "auth-cert-plate", text: "/dev/seu-usuario", tone: "brand", steps: [2], stem: 18 },
    ],
    fit: LIVE_FIT,
    headroom: 60,
  });
}

function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("user already registered"))
    return "Este e-mail já tem conta. Entre ou redefina a senha.";
  if (m.includes("at least 6")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.";
  if (m.includes("invalid email") || m.includes("unable to validate email"))
    return "Informe um e-mail válido.";
  if (m.includes("failed to fetch") || m.includes("network"))
    return "Sem conexão com o servidor de autenticação. Verifique sua internet.";
  return message;
}

export default function LoginPage() {
  const supabase = createClient();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<SentKind | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [resendInfo, setResendInfo] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const authScene = useMemo(() => buildAuthScene(), []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("erro") === "auth") {
      setError(
        "O link de confirmação é inválido ou expirou. Peça um novo e-mail abaixo ou entre novamente.",
      );
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [cooldown]);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setSent(null);
    setResendInfo(null);
  }

  async function handleGitHubLogin() {
    setGithubLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setError(translateAuthError(error.message));
      setGithubLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResendInfo(null);

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) {
        setError(translateAuthError(error.message));
      } else if (data.user && data.user.identities?.length === 0) {
        setError("Este e-mail já tem conta. Entre ou redefina a senha.");
      } else {
        setSent("signup");
        setCooldown(30);
      }
    } else if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/redefinir-senha`,
      });
      if (error) {
        setError(translateAuthError(error.message));
      } else {
        setSent("reset");
        setCooldown(30);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message.toLowerCase().includes("email not confirmed")) {
          setSent("unconfirmed");
        } else {
          setError(translateAuthError(error.message));
        }
      } else {
        window.location.href = "/";
      }
    }
    setLoading(false);
  }

  async function handleResend() {
    if (cooldown > 0) return;
    setResendInfo(null);
    setError(null);
    const { error } =
      sent === "reset"
        ? await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/callback?next=/redefinir-senha`,
          })
        : await supabase.auth.resend({
            type: "signup",
            email,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
          });
    if (error) {
      setError(translateAuthError(error.message));
    } else {
      setResendInfo("E-mail reenviado. Confira também a caixa de spam.");
      setCooldown(30);
    }
  }

  const title =
    mode === "signup"
      ? "Crie sua conta gratuita"
      : mode === "forgot"
        ? "Redefinir senha"
        : "Bem-vindo de volta";
  const subtitle =
    mode === "signup"
      ? "Leva menos de um minuto. Você confirma o e\u2011mail e já pode começar."
      : mode === "forgot"
        ? "Informe seu e-mail e enviaremos um link para criar uma nova senha."
        : "Entre para continuar sua trilha e recuperar seu XP.";

  const inputStyle = { background: "var(--iso-stage)" };

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1160px] flex-1 items-center px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid w-full gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:items-stretch">
          {/* Coluna esquerda (desktop): Palco Isométrico com IsometricShowcase */}
          <aside className={`${s.stage} hidden flex-col justify-between gap-8 p-8 lg:flex`}>
            <div className="flex items-center justify-between gap-3">
              <Link href="/" className={s.brand}>
                <span className={s.brandMark}>
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-extrabold tracking-tight">Formação Dev</span>
              </Link>
              <span className={s.pillBrand}>Conta gratuita</span>
            </div>

            <IsometricShowcase
              scene={authScene}
              steps={SHOWCASE_STEPS}
              figureClassName="max-w-[460px]"
              ariaLabelPrefix="Benefícios da conta Formação Dev"
              onPartClick={(partId, go) => {
                if (partId.startsWith("auth-cloud") || partId.startsWith("auth-term")) go(0);
                else if (partId.startsWith("auth-p")) go(1);
                else if (partId.startsWith("auth-cert")) go(2);
              }}
            />

            <p className={`${s.muted} flex items-start gap-2 text-xs leading-relaxed`}>
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--iso-ok-left)" }}
                aria-hidden="true"
              />
              Autenticação protegida pelo Supabase Auth. Sua senha nunca é armazenada em texto puro.
            </p>
          </aside>

          {/* Coluna direita: Formulário em s.card */}
          <section className={`${s.card} flex flex-col justify-center p-6 sm:p-9`}>
            <div className="mb-6 flex items-center justify-between gap-2">
              <Link href="/" className={`${s.btn} !px-3 !py-1.5 !text-xs`}>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Continuar sem conta
              </Link>
              <span className={`${s.pill} lg:hidden`}>Acesso</span>
            </div>

            {sent ? (
              <div className="space-y-5" role="status">
                <span className={s.pillBrand}>
                  <MailCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  E-mail enviado
                </span>

                <div className="space-y-2">
                  <h1 className="text-2xl font-extrabold tracking-tight">
                    {sent === "reset" ? "Verifique seu e-mail" : "Confirme seu e-mail"}
                  </h1>
                  <p className={`${s.muted} text-sm leading-relaxed`}>
                    {sent === "reset" ? (
                      <>Enviamos um link para redefinir sua senha para </>
                    ) : sent === "unconfirmed" ? (
                      <>Sua conta ainda não foi confirmada. Abra o link que enviamos para </>
                    ) : (
                      <>Enviamos um link de confirmação para </>
                    )}
                    <strong className="break-all" style={{ color: "var(--iso-text)" }}>
                      {email}
                    </strong>
                    .{" "}
                    {sent === "reset"
                      ? "Clique nele para escolher uma nova senha."
                      : "Clique nele para ativar sua conta e entrar automaticamente."}
                  </p>
                </div>

                <ol className={`${s.stage} space-y-2 p-4 text-sm ${s.muted}`}>
                  <li className="flex gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    <span>
                      Abra o e-mail enviado por{" "}
                      <strong style={{ color: "var(--iso-text)" }}>Supabase Auth</strong>.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    <span>Não achou? Veja a caixa de spam ou promoções.</span>
                  </li>
                </ol>

                {error && (
                  <Alert variant="danger" title="Não foi possível reenviar">
                    {error}
                  </Alert>
                )}
                {resendInfo && (
                  <Alert variant="success" title="Pronto">
                    {resendInfo}
                  </Alert>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="brand"
                    disabled={cooldown > 0}
                    leftIcon={<RefreshCw className="h-4 w-4" />}
                    onClick={handleResend}
                  >
                    {cooldown > 0 ? `Reenviar em ${cooldown}s` : "Reenviar e-mail"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => switchMode(sent === "reset" ? "signin" : "signup")}
                    className={`${s.btn} cursor-pointer !text-xs`}
                  >
                    {sent === "reset" ? "Voltar ao login" : "Usar outro e-mail"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-1.5">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
                  <p className={`${s.muted} text-sm`}>{subtitle}</p>
                </div>

                {mode !== "forgot" && (
                  <div
                    role="tablist"
                    aria-label="Entrar ou criar conta"
                    className={`mt-6 grid grid-cols-2 gap-1 rounded-xl border ${s.line} p-1`}
                    style={inputStyle}
                  >
                    {(
                      [
                        { id: "signin", label: "Entrar" },
                        { id: "signup", label: "Criar conta" },
                      ] as const
                    ).map((tab) => {
                      const active = mode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => switchMode(tab.id)}
                          className={`rounded-lg py-2 text-sm font-bold transition cursor-pointer ${
                            active ? s.card : s.muted
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {mode !== "forgot" && (
                  <>
                    <div className="mt-5">
                      <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        loading={githubLoading}
                        leftIcon={<Github className="h-4 w-4" />}
                        onClick={handleGitHubLogin}
                      >
                        Continuar com GitHub
                      </Button>
                    </div>

                    <div className={`my-5 flex items-center gap-3 text-xs ${s.muted}`}>
                      <div className={`h-px flex-1 border-t ${s.line}`} />
                      <span className={s.mono}>ou use seu e-mail</span>
                      <div className={`h-px flex-1 border-t ${s.line}`} />
                    </div>
                  </>
                )}

                <form
                  onSubmit={handleSubmit}
                  className={`space-y-4 ${mode === "forgot" ? "mt-6" : ""}`}
                >
                  <div>
                    <label
                      htmlFor="login-email"
                      className="mb-1.5 block text-xs font-bold"
                    >
                      E-mail
                    </label>
                    <div className="relative">
                      <Mail
                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
                        aria-hidden="true"
                      />
                      <input
                        ref={emailRef}
                        id="login-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com"
                        style={inputStyle}
                        className={`w-full rounded-xl border ${s.line} py-2.5 pl-10 pr-3.5 text-sm focus:outline-none`}
                      />
                    </div>
                  </div>

                  {mode !== "forgot" && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="login-password" className="block text-xs font-bold">
                          Senha
                        </label>
                        {mode === "signin" && (
                          <button
                            type="button"
                            onClick={() => switchMode("forgot")}
                            className="cursor-pointer text-xs font-bold hover:underline"
                            style={{ color: "var(--iso-brand-left)" }}
                          >
                            Esqueci a senha
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <Lock
                          className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
                          aria-hidden="true"
                        />
                        <input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          required
                          minLength={6}
                          autoComplete={mode === "signup" ? "new-password" : "current-password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          aria-describedby={mode === "signup" ? "password-hint" : undefined}
                          style={inputStyle}
                          className={`w-full rounded-xl border ${s.line} py-2.5 pl-10 pr-11 text-sm focus:outline-none`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                          aria-pressed={showPassword}
                          className={`absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg ${s.muted} transition hover:opacity-80`}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      {mode === "signup" && (
                        <p id="password-hint" className={`${s.muted} mt-1.5 text-xs`}>
                          Use pelo menos 6 caracteres.
                        </p>
                      )}
                    </div>
                  )}

                  {mode === "signup" && (
                    <div className={`${s.note} flex items-start gap-2.5 px-3.5 py-3 text-xs leading-relaxed`}>
                      <MailCheck
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--iso-brand-left)" }}
                        aria-hidden="true"
                      />
                      <span>
                        Depois de criar a conta, enviaremos um e-mail de confirmação (via Supabase
                        Auth). Você só consegue entrar depois de clicar no link.
                      </span>
                    </div>
                  )}

                  <div aria-live="polite">
                    {error && (
                      <Alert variant="danger" title="Não foi possível continuar">
                        {error}
                      </Alert>
                    )}
                  </div>

                  <Button type="submit" variant="brand" size="lg" fullWidth loading={loading}>
                    {mode === "signup"
                      ? "Criar conta"
                      : mode === "forgot"
                        ? "Enviar link de redefinição"
                        : "Entrar"}
                  </Button>
                </form>

                {mode === "forgot" && (
                  <button
                    type="button"
                    onClick={() => switchMode("signin")}
                    className={`${s.btn} mt-5 self-start cursor-pointer !text-xs`}
                  >
                    ← Voltar ao login
                  </button>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
