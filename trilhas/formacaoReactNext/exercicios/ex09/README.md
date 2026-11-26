# Exercício 09 — *Lifting State Up* e Estado Derivado (Evitando Estado Duplicado Desincronizado)

## 🎯 Objetivo
Elevar o estado compartilhado para o ancestral comum mais próximo (*Lifting State Up*) e calcular totais, descontos e alertas como **estado derivado durante o render**, eliminando estados redundantes que saem de sincronia.

## 📖 Conceito (Aprenda antes de codar)
Um dos maiores anti-padrões em React é duplicar no `useState` valores que já podem ser calculados a partir de outros estados ou props (por exemplo, guardar `nodes`, `pricePerNode` **e também** `const [total, setTotal] = useState(0)` tentando sincronizar com `useEffect`).

A arquitetura limpa em React segue duas regras:
1. **Lifting State Up**: Se dois componentes irmãos (`<ClusterConfigurator />` e `<BillingSummary />`) precisam ler ou alterar a mesma informação, suba o estado para o pai comum e passe dados via `props` e mutações via callbacks (`onNodesChange`).
2. **Estado Derivado**: Tudo que pode ser calculado a partir do estado mínimo é apenas uma constante JavaScript no corpo do componente!

```tsx
export function CloudEstimator() {
  // Estado MÍNIMO necessário (Single Source of Truth)
  const [nodes, setNodes] = useState(4);
  const [haEnabled, setHaEnabled] = useState(true);

  // Estado DERIVADO: zero useEffect, zero estado duplicado, impossível dessincronizar!
  const baseCost = nodes * 120;
  const haMultiplier = haEnabled ? 1.5 : 1;
  const subtotal = baseCost * haMultiplier;
  const volumeDiscount = nodes >= 8 ? Math.round(subtotal * 0.15) : 0;
  const monthlyTotal = subtotal - volumeDiscount;

  return (
    <div className="grid">
      <ClusterControls
        nodes={nodes}
        haEnabled={haEnabled}
        onNodesChange={setNodes}
        onToggleHa={() => setHaEnabled((v) => !v)}
      />
      <InvoiceSummary total={monthlyTotal} discount={volumeDiscount} />
    </div>
  );
}
```

## 📝 O que fazer
1. No `script.js`, localize `deriveInvoiceMetrics(state)` (`// TODO 1`) e calcule `baseCost` (`nodes * regionBasePrice`), `haCost` (`50%` extra sobre `baseCost` quando `haEnabled` for `true`) e `subtotal`.
2. Ainda em `deriveInvoiceMetrics` (`// TODO 2`), calcule `volumeDiscount` (`15%` de desconto arredondado sobre `subtotal` quando `nodes >= 8`, senão `0`) e `monthlyTotal = subtotal - volumeDiscount`.
3. Em `setupSiblingControls()` (`// TODO 3`), conecte o checkbox `#toggle-ha` ao estado elevado no pai chamando `updateParentState({ haEnabled: e.target.checked })` para que ambos os irmãos reflitam instantaneamente a Alta Disponibilidade!

## 💡 Dica
Antes de criar qualquer `const [x, setX] = useState()`, faça a pergunta da documentação oficial do React (*Thinking in React*): **"Este valor pode ser calculado a partir de estados ou props já existentes?"** Se a resposta for sim, **não use `useState`**!

## ✅ Resultado esperado
Mover o slider de nós, trocar a região ou marcar **Alta Disponibilidade Multi-AZ** atualizará simultaneamente o configurador à esquerda, a fatura detalhada à direita, o desconto automático de 15% a partir de 8 nós e o nível de SLA sugerido (`99.99%` com HA ativo).
