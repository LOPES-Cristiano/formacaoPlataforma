"use client";

import { Compass } from "lucide-react";
import { Card, State } from "lopes-ui";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12">
      <Card variant="default" radius="2xl" className="w-full max-w-lg p-6 sm:p-8">
        <State
          kind="empty"
          preset="not-found"
          title="Página ou exercício não encontrado (404)"
          description="O endereço acessado não existe ou foi movido. Volte para as trilhas para continuar praticando."
          actions={[
            {
              label: "Voltar para as Trilhas",
              href: "/",
              icon: <Compass className="h-4 w-4" />,
              variant: "primary",
            },
          ]}
        />
      </Card>
    </main>
  );
}
