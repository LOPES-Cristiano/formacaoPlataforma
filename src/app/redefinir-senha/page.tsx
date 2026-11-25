"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, KeyRound, Lock } from "lucide-react";
import { Alert, Button } from "lopes-ui";
import { createClient } from "@/lib/supabase/client";

const INPUT =
  "w-full rounded-xl border border-input-border bg-input px-3.5 py-2.5 pl-10 text-sm text-input-foreground transition focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20";

export default function RedefinirSenhaPage() {
  const supabase = createClient();
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setHasSession(Boolean(data.user)));
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setError(
        error.message.toLowerCase().includes("at least 6")
          ? "A senha precisa ter pelo menos 6 caracteres."
          : error.message
      );
      return;
    }
    setDone(true);
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-5 rounded-3xl border border-border bg-card/90 p-6 shadow-[var(--shadow-floating)] backdrop-blur sm:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-brand/25">
          {done ? (
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          ) : (
            <KeyRound className="h-6 w-6" aria-hidden="true" />
          )}
        </span>

        {done ? (
          <div className="space-y-4" role="status">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                Senha atualizada
              </h1>
              <p className="text-sm text-muted-foreground">
                Tudo certo. Você já está conectado com a nova senha.
              </p>
            </div>
            <Link href="/">
              <Button variant="brand" fullWidth>
                Ir para as trilhas
              </Button>
            </Link>
          </div>
        ) : hasSession === false ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                Link inválido ou expirado
              </h1>
              <p className="text-sm text-muted-foreground">
                Peça um novo e-mail de redefinição na tela de login.
              </p>
            </div>
            <Link href="/login">
              <Button variant="brand" fullWidth>
                Voltar ao login
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                Crie uma nova senha
              </h1>
              <p className="text-sm text-muted-foreground">Escolha uma senha com pelo menos 6 caracteres.</p>
            </div>

            {(["Nova senha", "Confirmar nova senha"] as const).map((label, i) => (
              <div key={label}>
                <label
                  htmlFor={`pw-${i}`}
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  {label}
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id={`pw-${i}`}
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={i === 0 ? password : confirm}
                    onChange={(e) => (i === 0 ? setPassword(e.target.value) : setConfirm(e.target.value))}
                    className={INPUT}
                  />
                </div>
              </div>
            ))}

            <div aria-live="polite">
              {error && <Alert variant="danger" title="Não foi possível salvar">{error}</Alert>}
            </div>

            <Button
              type="submit"
              variant="brand"
              size="lg"
              fullWidth
              loading={loading}
              disabled={hasSession === null}
            >
              Salvar nova senha
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
