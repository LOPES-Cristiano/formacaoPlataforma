"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Code2, KeyRound, Lock, ShieldCheck } from "lucide-react";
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

const SHOWCASE_STEPS: readonly IsometricShowcaseStep[] = [
  {
    id: "sync",
    tag: "Sincronizar XP",
    title: "Sincronizar XP na Nuvem",
    caption:
      "Recupere seu acesso com segurança e mantenha todo o seu progresso salvo na nuvem.",
  },
  {
    id: "podium",
    tag: "Subir no Pódio",
    title: "Subir no Pódio",
    caption:
      "Suas moedas de XP e sua ofensiva continuam intactas para você seguir subindo no ranking.",
  },
  {
    id: "certs",
    tag: "Certificados",
    title: "Emitir Certificados Verificáveis",
    caption:
      "Seus certificados emitidos e seu portfólio público permanecem vinculados à sua conta.",
  },
];

const resetTerminal = createTerminalPreset({
  id: "rst-term",
  x: 152,
  y: 48,
  z: BZ,
  tone: "brand",
  label: "KEY",
  ariaLabel: "Console de segurança",
});

const resetCloud = createServerRackPreset({
  id: "rst-cloud",
  x: 36,
  y: 48,
  z: BZ,
  tone: "mid",
  label: "AUTH",
  ariaLabel: "Servidor de autenticação",
});

const resetPodiumCoins = createCoinStackPreset({
  id: "rst-p1xp",
  x: 129,
  y: 84,
  z: BZ + 44,
  tone: "brand",
  label: "XP",
  ariaLabel: "Moedas de XP no pódio",
  count: 4,
});

const resetCertCoins = createCoinStackPreset({
  id: "rst-certxp",
  x: 48,
  y: 66,
  z: BZ,
  tone: "brand",
  label: "XP",
  ariaLabel: "Pilha de XP",
  count: 5,
});

const resetCert = createCertificatePreset({
  id: "rst-cert",
  x: 152,
  y: 66,
  z: BZ,
  tone: "brand",
  ariaLabel: "Certificado verificável",
});

const RESET_PODIUM_BLOCKS: PartDef[] = [
  {
    id: "rst-p2",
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
    id: "rst-p1",
    kind: "slab",
    tone: "brand",
    r: 6,
    bevel: 1.2,
    hatch: true,
    ariaLabel: "Primeiro lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "rst-p3",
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

function buildResetScene() {
  const step0: Group = {
    ...resetCloud.pose({ active: true, delay: 0 }),
    ...resetTerminal.pose({ typed: true, delay: 80 }),
  };

  const step1: Group = {
    "rst-p2": { x: 58, y: 131, w: 58, d: 58, z: BZ, h: 28, delay: 80 },
    "rst-p1": { x: 120, y: 75, w: 64, d: 64, z: BZ, h: 44, delay: 0 },
    "rst-p3": { x: 186, y: 23, w: 58, d: 58, z: BZ, h: 18, delay: 140 },
    ...resetPodiumCoins.pose({ count: 4, delay: 180 }),
  };

  const step2: Group = {
    ...resetCertCoins.pose({ count: 5, delay: 40 }),
    ...resetCert.pose({ sealed: true, delay: 100 }),
  };

  return makeScene({
    parts: [
      ...combinePresets(resetCloud, resetTerminal, resetPodiumCoins, resetCertCoins, resetCert),
      ...RESET_PODIUM_BLOCKS,
    ],
    poses: [step0, step1, step2],
    wires: [
      {
        id: "w-rst-sync",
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
        id: "w-rst-cert",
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
      { id: "rc-1", part: "rst-cloud-chassis", text: "Sessão segura ✓", tone: "ok", steps: [0], stem: 26 },
      { id: "rc-2", part: "rst-term-screen", text: "Nova credencial", tone: "brand", steps: [0], stem: 22 },
      { id: "rc-3", part: "rst-p1xp-coin3", text: "XP preservado", tone: "ok", steps: [1], stem: 22 },
      { id: "rc-4", part: "rst-cert-seal", text: "Certificados ativos ✓", tone: "ok", steps: [2], stem: 24 },
    ],
    fit: LIVE_FIT,
    headroom: 60,
  });
}

export default function RedefinirSenhaPage() {
  const supabase = createClient();
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const resetScene = useMemo(() => buildResetScene(), []);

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
          : error.message,
      );
      return;
    }
    setDone(true);
  }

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
              <span className={s.pillBrand}>Recuperação segura</span>
            </div>

            <IsometricShowcase
              scene={resetScene}
              steps={SHOWCASE_STEPS}
              figureClassName="max-w-[460px]"
              ariaLabelPrefix="Segurança e sincronização da conta"
              onPartClick={(partId, go) => {
                if (partId.startsWith("rst-cloud") || partId.startsWith("rst-term")) go(0);
                else if (partId.startsWith("rst-p")) go(1);
                else if (partId.startsWith("rst-cert")) go(2);
              }}
            />

            <p className={`${s.muted} flex items-start gap-2 text-xs leading-relaxed`}>
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--iso-ok-left)" }}
                aria-hidden="true"
              />
              Criptografia gerenciada pelo Supabase Auth. Sua nova senha entra em vigor na hora.
            </p>
          </aside>

          {/* Coluna direita: Formulário em s.card */}
          <section className={`${s.card} flex flex-col justify-center gap-5 p-6 sm:p-9`}>
            <div className="flex items-center justify-between gap-2">
              <Link href="/login" className={`${s.btn} !px-3 !py-1.5 !text-xs`}>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Voltar ao login
              </Link>
              <span className={s.pillBrand}>
                {done ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Atualizada
                  </>
                ) : (
                  <>
                    <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                    Nova senha
                  </>
                )}
              </span>
            </div>

            {done ? (
              <div className="space-y-5" role="status">
                <div className="space-y-1.5">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Senha atualizada
                  </h1>
                  <p className={`${s.muted} text-sm leading-relaxed`}>
                    Tudo certo. Você já está conectado com a nova senha e pode retomar seus estudos.
                  </p>
                </div>
                <Link href="/" className={`${s.btnBrand} w-full`}>
                  Ir para as trilhas
                </Link>
              </div>
            ) : hasSession === false ? (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Link inválido ou expirado
                  </h1>
                  <p className={`${s.muted} text-sm leading-relaxed`}>
                    Peça um novo e-mail de redefinição na tela de login para criar uma nova senha.
                  </p>
                </div>
                <Link href="/login" className={`${s.btnBrand} w-full`}>
                  Voltar ao login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Crie uma nova senha
                  </h1>
                  <p className={`${s.muted} text-sm`}>
                    Escolha uma senha com pelo menos 6 caracteres.
                  </p>
                </div>

                {(["Nova senha", "Confirmar nova senha"] as const).map((label, i) => (
                  <div key={label}>
                    <label htmlFor={`pw-${i}`} className="mb-1.5 block text-xs font-bold">
                      {label}
                    </label>
                    <div className="relative">
                      <Lock
                        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
                        aria-hidden="true"
                      />
                      <input
                        id={`pw-${i}`}
                        type="password"
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={i === 0 ? password : confirm}
                        onChange={(e) =>
                          i === 0 ? setPassword(e.target.value) : setConfirm(e.target.value)
                        }
                        style={{ background: "var(--iso-stage)" }}
                        className={`w-full rounded-xl border ${s.line} py-2.5 pl-10 pr-3.5 text-sm focus:outline-none`}
                      />
                    </div>
                  </div>
                ))}

                <div aria-live="polite">
                  {error && (
                    <Alert variant="danger" title="Não foi possível salvar">
                      {error}
                    </Alert>
                  )}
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
          </section>
        </div>
      </main>
    </div>
  );
}
