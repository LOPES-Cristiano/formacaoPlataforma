# Exercício 19 — URL como Fonte da Verdade (`searchParams` para Filtros e Paginação Compartilháveis)

## 🎯 Objetivo
Substituir filtros presos apenas na memória volátil do `useState` pela **URL como fonte única da verdade** (`URLSearchParams` / `useSearchParams` no Next.js), tornando buscas, ordenações e paginação compartilháveis por link e resistentes ao F5.

## 📖 Conceito (Aprenda antes de codar)
Se um usuário filtra um catálogo por **Categoria: Next.js**, **Nível: Avançado** e vai para a **Página 2**, copia o link e manda para um colega no Slack — o que seu colega vê? Se você guardou tudo apenas em `useState`, ele vê a página inicial sem filtro nenhum!

Em aplicações Next.js profissionais, lemos o estado diretamente de `searchParams` e atualizamos a query string com `URLSearchParams`:

```tsx
"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function CatalogFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const category = searchParams.get("category") ?? "all";
  const q = searchParams.get("q") ?? "";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key); // Mantém a URL limpa!

    if (key !== "page") params.set("page", "1"); // Resetar página ao filtrar!
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return <input defaultValue={q} onChange={(e) => updateParam("q", e.target.value)} />;
}
```

## 📝 O que fazer
1. No `script.js`, localize `parseCatalogParams(queryString)` (`// TODO 1`) e extraia `q`, `track` (`"all"` por padrão), `sort` (`"popular"` por padrão) e `page` (inteiro `>= 1`) usando `new URLSearchParams(queryString)`.
2. Em `patchUrlSearch(patch)` (`// TODO 2`), remova chaves vazias ou iguais a `"all"` com `params.delete(key)` e **sempre resete `page` para `"1"`** quando o usuário alterar `q`, `track` ou `sort`!
3. Teste colar um *deep link* como `?track=nextjs&sort=rating&page=1` na barra de URL simulada para ver toda a tela hidratar automaticamente a partir da query string!

## 💡 Dica
Resetar `page=1` ao trocar um filtro evita o bug clássico de "Página Vazia Fantasma": o usuário estava na página 4 de 40 itens, filtra para uma categoria com apenas 3 itens e fica preso olhando `page=4` vazia!

## ✅ Resultado esperado
Qualquer busca, troca de trilha, ordenação ou mudança de página refletirá instantaneamente na query string `?...`, removerá parâmetros vazios para manter a URL limpa e permitirá restaurar exatamente a mesma visão ao colar um link compartilhado.
