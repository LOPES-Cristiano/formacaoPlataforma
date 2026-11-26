# Exercício 23 — Nginx Reverse Proxy: Gerador de Blocos location e Header X-Real-IP

## 🎯 Objetivo
Gerar blocos `location` de um `nginx.conf` para rotear requisições HTTP para múltiplos microsserviços com headers de encaminhamento adequados.

## 📖 Conceito (Aprenda antes de codar)
O **Nginx** como Reverse Proxy centraliza TLS, roteamento por prefixo de URL e balanceamento de carga.
Ao encaminhar requisições com `proxy_pass`, é essencial preservar o host e o IP real do cliente com `X-Real-IP` e `X-Forwarded-For`.

## 📝 O que fazer
Abra o arquivo `exercicio23.js` e complete os `// TODO:`:
1. Complete `gerarNginxLocations(rotas)` onde cada rota tem `{ prefixo, upstream }`.
2. Para cada rota, gere o bloco:
   - `location <prefixo> {`
   - `  proxy_pass <upstream>;`
   - `  proxy_set_header X-Real-IP $remote_addr;`
   - `}`
3. Una todos os blocos separados por `\n`.

## 💡 Dica
Use `.map()` sobre o array `rotas` e `.join("\n")`.

## ✅ Resultado esperado
```text
location /api/users {
  proxy_pass http://users-svc:3001;
  proxy_set_header X-Real-IP $remote_addr;
}
location /api/orders {
  proxy_pass http://orders-svc:3002;
  proxy_set_header X-Real-IP $remote_addr;
}
```
