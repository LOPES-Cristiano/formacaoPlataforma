# Exercício 05 — Pegadinha de Ambientes (Caça-Bug): Isolando development, staging e production

## 🎯 Objetivo
Corrigir um bug clássico de configuração onde `staging` ou um `NODE_ENV` esquecido (`undefined`) aciona cobranças reais de `production` ou libera reset destrutivo do banco de dados.

## 📖 Conceito (Aprenda antes de codar)
Em times profissionais, separamos pelo menos três ambientes:
- **`development`**: máquina local do dev — usa gateway `"sandbox"` e permite popular/resetar banco local (`permitirResetBanco: true`).
- **`staging`**: homologação/QA — usa gateway `"sandbox"`, mas **bloqueia** reset automático de banco (`permitirResetBanco: false`).
- **`production`**: clientes reais — usa gateway `"live"` e **bloqueia** reset de banco (`permitirResetBanco: false`).

**Duas armadilhas reais de Caça-Bug**:
1. Escrever `gateway = nodeEnv !== "development" ? "live" : "sandbox"` faz o QA em **`staging` cobrar cartões de verdade**!
2. Escrever `permitirResetBanco = nodeEnv !== "production"` faz um servidor com `NODE_ENV` esquecido (`undefined`) permitir apagar tabelas!
A regra de ouro é **comparação positiva estrita (`===`)** e padrão seguro (*safe default*).

## 📝 O que fazer
Abra o arquivo `exercicio05.js` e corrija os bugs em `obterPerfilAmbiente(nodeEnv)`:
1. `gateway` deve ser `"live"` **somente** quando `nodeEnv === "production"` (em todos os outros casos, `"sandbox"`).
2. `permitirResetBanco` deve ser `true` **somente** quando `nodeEnv === "development"` (em todos os outros casos, `false`).

## 💡 Dica
Duas comparações explícitas resolvem ambas as armadilhas: `nodeEnv === "production"` e `nodeEnv === "development"`.

## ✅ Resultado esperado
```text
development -> gateway=sandbox | resetBanco=true
staging -> gateway=sandbox | resetBanco=false
production -> gateway=live | resetBanco=false
undefined -> gateway=sandbox | resetBanco=false
```
