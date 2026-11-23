"use client";

import { useState } from "react";
import Link from "next/link";
import { Github, Mail, ArrowLeft } from "lucide-react";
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
      else setMessage("Conta criada! Verifique seu e-mail para confirmar.");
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
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-200 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para trilhas
        </Link>

        <h1 className="text-2xl font-bold tracking-tight">
          {isSignUp ? "Criar conta" : "Entrar na Formação Dev"}
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Salve seu progresso, ganhe XP e compartilhe suas resoluções com outros alunos.
        </p>

        <button
          type="button"
          onClick={handleGitHubLogin}
          disabled={loading}
          className="mt-6 w-full flex items-center justify-center gap-2 rounded-lg bg-zinc-100 text-zinc-950 font-medium py-2.5 px-4 hover:bg-zinc-200 transition disabled:opacity-50 cursor-pointer"
        >
          <Github className="w-5 h-5" />
          Continuar com GitHub
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-zinc-500">
          <div className="h-px flex-1 bg-zinc-800" />
          ou com e-mail
          <div className="h-px flex-1 bg-zinc-800" />
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              E-mail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              Senha
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-950/40 border border-red-900/50 rounded-lg p-2.5">
              {error}
            </p>
          )}
          {message && (
            <p className="text-xs text-indigo-400 bg-indigo-950/40 border border-indigo-900/50 rounded-lg p-2.5">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 transition disabled:opacity-50 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            {isSignUp ? "Criar conta" : "Entrar"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-zinc-400">
          {isSignUp ? "Já tem conta?" : "Ainda não tem conta?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
              setMessage(null);
            }}
            className="text-indigo-400 hover:underline cursor-pointer"
          >
            {isSignUp ? "Entrar" : "Criar agora"}
          </button>
        </p>
      </div>
    </div>
  );
}
