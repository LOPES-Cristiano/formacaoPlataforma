# Exercício 24 — Agregação e Soma de Colunas com `awk`

## 🎯 Objetivo
Usar `awk` para filtrar registros, somar valores numéricos de uma coluna e imprimir um resumo no bloco `END`.

## 📖 Conceito (Aprenda antes de codar)
O `awk` processa arquivos linha a linha dividindo cada linha em campos (`$1`, `$2`, `$3`...).
- `-F','` define o separador de campos como vírgula.
- `NR > 1` ignora a primeira linha (cabeçalho).
- Variáveis acumuladoras como `soma += $3` podem ser exibidas no bloco `END { ... }` após ler todo o arquivo.

## 📝 O que fazer
Abra o arquivo `exercicio24.sh` e complete os `# TODO:`:
1. Processe `custos.csv` com `awk -F','`.
2. Ignore o cabeçalho (`NR > 1`) e acumule o valor da coluna 3 (`custo_usd`) em `total`.
3. Acumule também apenas os custos cujo ambiente (`$2`) seja `prod` em `total_prod`.
4. No bloco `END`, imprima `Total geral: $<total>` e `Total prod: $<total_prod>`.

## 💡 Dica
No `awk`, use `if ($2 == "prod") total_prod += $3` dentro da regra `NR > 1 { ... }`.

## ✅ Resultado esperado
```text
Total geral: $430
Total prod: $350
```
