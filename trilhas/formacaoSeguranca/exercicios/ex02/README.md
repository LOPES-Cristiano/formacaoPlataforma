# Exercício 02 — Pegadinha #1 de AppSec (Caça-Bug): Por Que Blocklist Ingênua (replace("<script>", "")) Falha vs Allowlist

## 🎯 Objetivo
Ver na prática como atacantes burlam uma **Blocklist ingênua** (`.replace("<script>", "")`) e substituí-la por uma **Allowlist estrita** para validar nomes de usuário (`username`).

## 📖 Conceito (Aprenda antes de codar)
Iniciantes costumam tentar "limpar" entradas apagando palavras proibidas (*Blocklist*), como `input.replace("<script>", "")`. Isso falha miseravelmente por três motivos:
1. **Aninhamento (*nested bypass*)**: se o atacante enviar `<scr<script>ipt>alert(1)</script>`, remover o `<script>` do meio junta as pontas e **forma `<script>alert(1)</script>`**!
2. **Caixa alta/mista**: `<SCRIPT>` passa sem ser notado.
3. **Vetores alternativos**: `<img src=x onerror=alert(1)>` executa JavaScript sem usar a tag `<script>`!

Em AppSec, para identificadores como `username`, usamos **Allowlist**: definimos exatamente os caracteres permitidos (ex: letras, números e `_`, de 3 a 20 caracteres) e rejeitamos todo o resto!

## 📝 O que fazer
Abra o arquivo `exercicio02.js` e complete os `// TODO:`:
1. Observe `sanitizarBlocklistIngenua` demonstrando o bypass real com `<scr<script>ipt>`.
2. Complete `validarUsernameAllowlist(username)` retornando `true` somente se `typeof username === "string"` e casar com `/^[a-zA-Z0-9_]{3,20}$/`.

## 💡 Dica
Use `/^[a-zA-Z0-9_]{3,20}$/.test(username)` — os âncoras `^` (início) e `$` (fim) garantem que toda a string respeite a regra!

## ✅ Resultado esperado
```text
Bypass na blocklist ingenua: <script>alert(1)</script>
ana_dev_99 -> VALIDO
<SCR<script>IPT> -> BLOQUEADO
<img onerror=alert(1)> -> BLOQUEADO
```
