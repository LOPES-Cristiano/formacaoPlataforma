# Exercício 30 — Account Lockout Anti-Brute-Force: Contador de Falhas com Reset no Sucesso

## 🎯 Objetivo
Proteger um endpoint de autenticação contra ataques de força bruta e *credential stuffing* bloqueando temporariamente IPs/contas após falhas consecutivas.

## 📖 Conceito (Aprenda antes de codar)
Sem proteção de **Rate Limiting / Account Lockout**, atacantes podem testar milhares de senhas por segundo.
Uma defesa eficaz conta falhas consecutivas por chave (`ip:email`), bloqueia ao atingir o limite (ex: 3 falhas) e zera o contador após um login bem-sucedido.

## 📝 O que fazer
Abra o arquivo `exercicio30.js` e complete os `// TODO:`:
1. Complete `ProtecaoBruteForce(maxTentativas)`:
   - `registrarFalha(chave)`: incrementa falhas da chave.
   - `registrarSucesso(chave)`: remove/zera falhas da chave.
   - `estaBloqueado(chave)`: retorna `true` se as falhas forem `>= this.maxTentativas`.

## 💡 Dica
Use `new Map()` para mapear cada chave ao seu número atual de falhas.

## ✅ Resultado esperado
```text
Apos 2 falhas -> bloqueado=false
Apos 3 falhas -> bloqueado=true
Apos login valido -> bloqueado=false
```
