"use client";

import { useEffect, useRef, useState } from "react";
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
  Medal,
  RefreshCw,
  ShieldCheck,
  Trophy,
  UserRound,
  Cloud,
} from "lucide-react";
import { Alert, Button } from "lopes-ui";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "forgot";
type SentKind = "signup" | "reset" | "unconfirmed";

const BENEFITS = [
  { icon: Cloud, title: "XP sincronizado", text: "Continue de onde parou em qualquer dispositivo." },
  { icon: Trophy, title: "Ranking e pódio", text: "Apareça entre os alunos com mais XP." },
  { icon: Medal, title: "Certificados e portfólio", text: "Perfil público com suas conquistas e entregas." },
  { icon: UserRound, title: "Resoluções da comunidade", text: "Compartilhe e veja soluções de outros alunos." },
];

const INPUT =
  "w-full rounded-xl border border-input-border bg-input px-3.5 py-2.5 text-sm text-input-foreground placeholder:text-input-placeholder transition focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20";

function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("user already registered")) return "Este e-mail já tem conta. Entre ou redefina a senha.";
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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("erro") === "auth") {
      setError(
        "O link de confirmação é inválido ou expirou. Peça um novo e-mail abaixo ou entre novamente."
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

  return (
    <main className="flex flex-1 items-center justify-center px-4 pb-28 pt-8 sm:py-12 md:pb-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card/90 shadow-[var(--shadow-floating)] backdrop-blur lg:grid-cols-2">
        {/* Painel de beneficios */}
        <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden border-r border-border bg-surface-muted/50 p-10 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
          />
          <div className="relative space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-foreground">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              Formação Dev
            </Link>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-foreground">
              Sua evolução, <span className="text-gradient">salva e sincronizada.</span>
            </h2>
            <ul className="space-y-4">
              {BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <li key={b.title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">{b.title}</p>
                      <p className="text-sm text-muted-foreground">{b.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="relative flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
            Autenticação feita pelo Supabase Auth. Sua senha nunca é guardada em texto puro.
          </p>
        </aside>

        {/* Formulario */}
        <section className="p-6 sm:p-10 lg:min-h-[660px]">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Continuar sem conta
          </Link>

          {sent ? (
            <div className="space-y-5" role="status">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-brand/25">
                <MailCheck className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {sent === "reset" ? "Verifique seu e-mail" : "Confirme seu e-mail"}
                </h1>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {sent === "reset" ? (
                    <>Enviamos um link para redefinir sua senha para </>
                  ) : sent === "unconfirmed" ? (
                    <>Sua conta ainda não foi confirmada. Abra o link que enviamos para </>
                  ) : (
                    <>Enviamos um link de confirmação para </>
                  )}
                  <strong className="break-all text-foreground">{email}</strong>.{" "}
                  {sent === "reset"
                    ? "Clique nele para escolher uma nova senha."
                    : "Clique nele para ativar sua conta e entrar automaticamente."}
                </p>
              </div>

              <ol className="space-y-2 rounded-xl border border-border bg-surface-muted/50 p-4 text-sm text-muted-foreground">
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  Abra o e-mail enviado por <strong className="text-foreground">Supabase Auth</strong>.
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  Não achou? Veja a caixa de spam ou promoções.
                </li>
              </ol>

              {error && <Alert variant="danger" title="Não foi possível reenviar">{error}</Alert>}
              {resendInfo && <Alert variant="success" title="Pronto">{resendInfo}</Alert>}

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
                  className="text-sm font-semibold text-muted-foreground transition hover:text-foreground cursor-pointer"
                >
                  {sent === "reset" ? "Voltar ao login" : "Usar outro e-mail"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {title}
                </h1>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              </div>

              {mode !== "forgot" && (
                <div
                  role="tablist"
                  aria-label="Entrar ou criar conta"
                  className="mt-6 grid grid-cols-2 rounded-xl border border-border bg-surface-muted/50 p-1"
                >
                  {(
                    [
                      { id: "signin", label: "Entrar" },
                      { id: "signup", label: "Criar conta" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={mode === tab.id}
                      onClick={() => switchMode(tab.id)}
                      className={`rounded-lg py-2 text-sm font-semibold transition cursor-pointer ${
                        mode === tab.id
                          ? "bg-card text-foreground shadow-2xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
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

                  <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="h-px flex-1 bg-border" />
                    <span>ou use seu e-mail</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                </>
              )}

              <form onSubmit={handleSubmit} className={`space-y-4 ${mode === "forgot" ? "mt-6" : ""}`}>
                <div>
                  <label htmlFor="login-email" className="mb-1.5 block text-xs font-semibold text-foreground">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                      className={`${INPUT} pl-10`}
                    />
                  </div>
                </div>

                {mode !== "forgot" && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="login-password" className="block text-xs font-semibold text-foreground">
                        Senha
                      </label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          onClick={() => switchMode("forgot")}
                          className="text-xs font-semibold text-brand hover:underline cursor-pointer"
                        >
                          Esqueci a senha
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                        className={`${INPUT} pl-10 pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                        aria-pressed={showPassword}
                        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-surface-hover hover:text-foreground cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {mode === "signup" && (
                      <p id="password-hint" className="mt-1.5 text-xs text-muted-foreground">
                        Use pelo menos 6 caracteres.
                      </p>
                    )}
                  </div>
                )}

                {mode === "signup" && (
                  <p className="flex items-start gap-2 rounded-xl border border-brand/25 bg-brand-soft/40 px-3.5 py-3 text-xs leading-relaxed text-foreground/85">
                    <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    Depois de criar a conta, enviaremos um e-mail de confirmação (via Supabase Auth).
                    Você só consegue entrar depois de clicar no link.
                  </p>
                )}

                <div aria-live="polite">
                  {error && <Alert variant="danger" title="Não foi possível continuar">{error}</Alert>}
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
                  className="mt-5 text-sm font-semibold text-muted-foreground transition hover:text-foreground cursor-pointer"
                >
                  ← Voltar ao login
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
