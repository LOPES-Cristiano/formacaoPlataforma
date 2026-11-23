"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Github, Mail, Sparkles } from "lucide-react";
import { Alert, Button, Card } from "lopes-ui";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGitHubLogin() {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  async function handleEmailAuth(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) setError(error.message);
      else setMessage("Conta criada! Verifique seu e-mail para confirmar o acesso.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(error.message);
      else window.location.href = "/";
    }
    setLoading(false);
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10 bg-background">
      <Card variant="default" radius="2xl" shadow="md" className="w-full max-w-md p-6 sm:p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-5 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Continuar sem conta
        </Link>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-soft-foreground mb-3">
          <Sparkles className="w-3 h-3" />
          Sincronização na Nuvem
        </div>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {isSignUp ? "Criar conta gratuita" : "Entrar na Formação Dev"}
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Sincronize seu XP entre dispositivos, apareça no ranking e compartilhe suas resoluções.
        </p>

        <div className="mt-6">
          <Button
            type="button"
            variant="primary"
            fullWidth
            loading={loading}
            leftIcon={<Github className="w-4 h-4" />}
            onClick={handleGitHubLogin}
          >
            Continuar com GitHub
          </Button>
        </div>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="h-px flex-1 bg-border" />
          <span>ou com e-mail</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-foreground mb-1.5"
            >
              E-mail
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-input-foreground placeholder:text-input-placeholder focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-foreground mb-1.5"
            >
              Senha
            </label>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-input-foreground placeholder:text-input-placeholder focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </div>

          {error && <Alert variant="danger" title="Não foi possível autenticar">{error}</Alert>}
          {message && <Alert variant="success" title="Quase lá!">{message}</Alert>}

          <Button
            type="submit"
            variant="brand"
            fullWidth
            loading={loading}
            leftIcon={<Mail className="w-4 h-4" />}
          >
            {isSignUp ? "Criar conta" : "Entrar com e-mail"}
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          {isSignUp ? "Já tem conta?" : "Ainda não tem conta?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
              setMessage(null);
            }}
            className="font-semibold text-brand hover:underline cursor-pointer"
          >
            {isSignUp ? "Fazer login" : "Criar agora"}
          </button>
        </p>
      </Card>
    </main>
  );
}
