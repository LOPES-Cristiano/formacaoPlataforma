# Exercício 56 — Laços Aninhados e Grade de Combinações

## 🎯 Objetivo
Combinar laços externos e internos para gerar produtos cartesianos (variações de catálogo) e inspecionar matrizes bidimensionais.

## 📖 Conceito (Aprenda antes de codar)
Quando colocamos um laço dentro de outro (**laços aninhados**), para **cada única volta** do laço externo, o laço interno executa seu ciclo completo do início ao fim. Se o laço externo tem $N$ elementos e o interno tem $M$ elementos, o corpo mais interno rodará $N \times M$ vezes.

Essa estrutura resolve dois problemas clássicos do dia a dia: gerar **todas as combinações possíveis** entre duas ou mais listas (como tamanho $\times$ cor na geração de SKUs de e-commerce) e percorrer **grades ou matrizes 2D** (`grade[linha][coluna]`), como mapas de assentos, planilhas e tabuleiros.

```js
const fileiras = ["A", "B"];
for (const f of fileiras) {
  for (let poltrona = 1; poltrona <= 2; poltrona++) {
    console.log(`Assento ${f}${poltrona}`); // A1, A2, B1, B2
  }
}
```

## 📝 O que fazer
1. Com `tamanhos = ["P", "M", "G"]` e `cores = ["PRETO", "AZUL"]`, use dois laços aninhados (externo em `tamanhos`, interno em `cores`) para montar os códigos `CAM-<TAMANHO>-<COR>`, guardando-os em um array `skus` ou imprimindo cada linha `SKU gerado: CAM-<TAMANHO>-<COR>`. Ao final dessa etapa, imprima `Total de SKUs: 6`.
2. Em seguida, inspecione a matriz `mapaAssentos` (`"L"` = livre, `"O"` = ocupado) usando `nomesFileiras = ["A", "B"]`: percorra cada `linha` e cada `coluna` e, sempre que `mapaAssentos[linha][coluna] === "L"`, adicione o código `${nomesFileiras[linha]}${coluna + 1}` a um array `livres`.
3. Imprima `Assentos livres (X): <lista separada por virgula e espaco>`.

## 💡 Dica
Use nomes de variáveis semânticos (`linha` e `coluna`, ou `tamanho` e `cor`) em vez de misturar ou reutilizar o mesmo identificador `i` nos dois laços! Sombrear `let i` dentro de outro `let i` dificulta a leitura e causa bugs sutis de indexação.

## ✅ Resultado esperado
```text
SKU gerado: CAM-P-PRETO
SKU gerado: CAM-P-AZUL
SKU gerado: CAM-M-PRETO
SKU gerado: CAM-M-AZUL
SKU gerado: CAM-G-PRETO
SKU gerado: CAM-G-AZUL
Total de SKUs: 6
Assentos livres (3): A1, A3, B3
```
