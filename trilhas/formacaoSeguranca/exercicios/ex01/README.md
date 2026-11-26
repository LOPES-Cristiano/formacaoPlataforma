# Exercício 01 — Tríade CIA na Prática: Classificando Incidentes em Confidencialidade, Integridade e Disponibilidade

## 🎯 Objetivo
Classificar incidentes reais do dia a dia de engenharia nos três pilares fundamentais da Segurança da Informação (**Tríade CIA / CID**: **C**onfidencialidade, **I**ntegridade e **D**isponibilidade).

## 📖 Conceito (Aprenda antes de codar)
Antes de escrever defesas de código, toda análise de segurança começa respondendo qual pilar da **Tríade CIA** está em risco:
- **`CONFIDENCIALIDADE`**: garantir que apenas pessoas/sistemas autorizados leiam a informação (ex: vazamento de CPFs num bucket público).
- **`INTEGRIDADE`**: garantir que dados não sejam alterados ou adulterados indevidamente (ex: atacante mudando o valor de um pedido ou adulterando um pacote npm).
- **`DISPONIBILIDADE`**: garantir que o serviço esteja de pé quando o usuário legítimo precisar (ex: ataque DDoS derrubando a API de pagamentos).

## 📝 O que fazer
Abra o arquivo `exercicio01.js` e complete os `// TODO:`:
1. Complete `classificarPilarAfetado(tipoEvento)` retornando:
   - `"CONFIDENCIALIDADE"` quando `tipoEvento === "VAZAMENTO_DADOS"`
   - `"INTEGRIDADE"` quando `tipoEvento === "ADULTERACAO_SALDO"`
   - `"DISPONIBILIDADE"` quando `tipoEvento === "ATAQUE_DDOS"`
   - `"DESCONHECIDO"` para qualquer outro valor

## 💡 Dica
Você pode usar um objeto de mapeamento (`mapa[tipoEvento] || "DESCONHECIDO"`) ou `switch`.

## ✅ Resultado esperado
```text
Bucket S3 aberto com CPFs -> CONFIDENCIALIDADE
Valor do pedido alterado no request -> INTEGRIDADE
API fora do ar por flood de trafego -> DISPONIBILIDADE
```
