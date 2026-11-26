# Exercício 21 — Projeto 1 — Data Table Interativa (Ordenação por Coluna, Busca e Paginação)

## 🎯 Objetivo
Construir uma **Data Table corporativa acessível e performática**, integrando busca textual, ordenação ascendente/descendente com `aria-sort` semântico, `Intl.Collator` e paginação reativa.

## 📖 Conceito (Aprenda antes de codar)
Tabelas administrativas são o coração de qualquer SaaS B2B em React & Next.js. Para construí-las com padrão de engenharia sênior:
1. **Semântica & Acessibilidade**: cada coluna ordenável usa `<th scope="col">` contendo um `<button type="button">`, e apenas a coluna ativa recebe `aria-sort="ascending"` ou `"descending"` (nunca `aria-sort="none"`).
2. **Pipeline Declarativo Imutável**: `dadosBrutos → filtroBusca → .toSorted(...) → slicePagina`.
3. **Comparação Correta**: strings com acentos e números embutidos usam `Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" })`, enquanto valores monetários ordenam pelo número bruto, nunca pela string formatada `"R$ 1.200"`!

```tsx
interface AccountRow {
  id: string;
  company: string;
  plan: "Starter" | "Pro" | "Enterprise";
  mrr: number;
  health: number;
}

const collator = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

export function AccountsDataTable({ rows }: { rows: AccountRow[] }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<"company" | "mrr" | "health">("mrr");
  const [dir, setDir] = useState<"ascending" | "descending">("descending");
  const [page, setPage] = useState(1);

  const processed = useMemo(() => {
    const factor = dir === "ascending" ? 1 : -1;
    return rows
      .filter((r) => r.company.toLowerCase().includes(query.toLowerCase()))
      .toSorted((a, b) =>
        sortKey === "company"
          ? factor * collator.compare(a.company, b.company)
          : factor * (a[sortKey] - b[sortKey])
      );
  }, [rows, query, sortKey, dir]);

  return <table>{/* Cabeçalhos com <button> e aria-sort na <th> ativa */}</table>;
}
```

## 📝 O que fazer
1. No `script.js`, localize `compareAccounts(a, b, key, type, direction)` (`// TODO 1`) e implemente a comparação usando `collator.compare(a[key], b[key])` para `type === "text"` e subtração numérica `a[key] - b[key]` para `type === "number"`, multiplicando pelo `factor` (`1` ou `-1`).
2. Em `syncHeaderAriaSort()` (`// TODO 2`), aplique `aria-sort` exclusivamente na `<th>` ativa e remova o atributo das demais colunas com `removeAttribute("aria-sort")`.
3. Ao pesquisar no input `#table-search` (`// TODO 3`), resete `tableState.page = 1` para evitar ficar preso em páginas vazias!

## 💡 Dica
Ao anunciar reordenações para leitores de tela, **nunca coloque `aria-live` na `<table>` inteira** (isso faria o leitor narrar todas as linhas movidas de uma vez). Use um único elemento `<p role="status" class="visually-hidden">` anunciando o resumo: *"Ordenado por MRR, decrescente, 8 contas"*.

## ✅ Resultado esperado
Clicar nos botões de cabeçalho (**Empresa**, **MRR Mensal**, **Health Score**) alternará entre `ascending` e `descending` com indicador visual guiado por `th[aria-sort]`, filtrará em tempo real pela busca e paginará de 4 em 4 registros.
