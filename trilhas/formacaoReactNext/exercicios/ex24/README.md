# Exercício 24 — Projeto Final — Dashboard Administrativo Completo (KPIs Derivados, Filtros e CRUD)

## 🎯 Objetivo
Consolidar todos os pilares da trilha **TypeScript, React & Next.js** em um **Dashboard Administrativo Executivo** completo com **KPIs derivados em tempo real**, filtros combinados, criação validada e mutações imutáveis de status e exclusão.

## 📖 Conceito (Aprenda antes de codar)
Em um painel executivo real, os cartões de KPI no topo (**Receita Mensal Recorrente (MRR)**, **Contratos Ativos**, **Ticket Médio** e **Receita em Risco**), a barra de metas e a listagem filtrada **jamais** devem manter contadores separados manualmente.

Toda a aplicação nasce de uma **única coleção imutável tipada** (`Contract[]`), de onde derivamos simultaneamente:
1. **KPIs Globais da Operação**: calculados a partir de `contracts` em uma única passagem eficiente (`js-combine-iterations`).
2. **Visão Filtrada**: combinando busca textual + filtro de status (`active | trial | risk`).
3. **Ações CRUD Imutáveis**: adicionar contrato (`[novo, ...prev]`), alternar saúde do contrato (`.map()`) e encerrar contrato (`.filter()`).

```tsx
export type ContractStatus = "active" | "trial" | "risk";

export interface SaaSContract {
  id: string;
  client: string;
  owner: string;
  mrr: number;
  status: ContractStatus;
}

export function ExecutiveDashboard() {
  const [contracts, setContracts] = useState<SaaSContract[]>(INITIAL_CONTRACTS);
  const [statusFilter, setStatusFilter] = useState<"all" | ContractStatus>("all");
  const [search, setSearch] = useState("");

  // KPIs 100% derivados da fonte única de verdade!
  const kpis = useMemo(() => {
    let activeMrr = 0;
    let activeCount = 0;
    let riskMrr = 0;

    for (const c of contracts) {
      if (c.status === "active") {
        activeMrr += c.mrr;
        activeCount += 1;
      } else if (c.status === "risk") {
        riskMrr += c.mrr;
      }
    }

    const avgTicket = activeCount > 0 ? Math.round(activeMrr / activeCount) : 0;
    return { activeMrr, activeCount, avgTicket, riskMrr };
  }, [contracts]);

  return <main>{/* KPIs + Filtros + Formulário + Tabela CRUD */}</main>;
}
```

## 📝 O que fazer
1. No `script.js`, localize `deriveExecutiveKpis(contracts)` (`// TODO 1`) e acumule em um único loop `activeMrr`, `activeCount`, `riskMrr` e `avgTicket` (`activeCount > 0 ? Math.round(activeMrr / activeCount) : 0`).
2. Em `cycleContractStatus(id)` (`// TODO 2`), alterne o status de forma imutável na sequência `"active" → "risk" → "trial" → "active"` para observar o MRR Ativo e o MRR em Risco reagirem na hora!
3. Cadastre novos contratos pelo formulário rápido, combine os filtros de status + busca e valide como os 4 KPIs e a meta mensal de R$ 100.000 se mantêm sincronizados!

## 💡 Dica
Combinar múltiplas agregações (`activeMrr`, `activeCount`, `riskMrr`) em **um único `for...of`** em vez de encadear quatro `.filter().reduce()` seguidos reduz alocações intermediárias de arrays e segue a diretriz `js-combine-iterations` de alta performance em React!

## ✅ Resultado esperado
Um **Command Center Executivo** completo onde cadastrar contratos, alternar status entre **Ativo**, **Em Risco** e **Trial**, filtrar registros ou excluir linhas recalcula instantaneamente o **MRR Ativo**, o **Ticket Médio**, o **MRR em Risco** e o progresso percentual da meta mensal!
