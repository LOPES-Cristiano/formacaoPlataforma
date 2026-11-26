# Exercício 19 — Reverse Proxy: Simulador de Roteamento por Prefixo de URL

## 🎯 Objetivo
Entender como um Reverse Proxy (Nginx / Load Balancer) direciona URLs para diferentes microserviços internos.

## 📖 Conceito (Aprenda antes de codar)
Em produção, o usuário acessa um único domínio (`https://app.com`), e o **Reverse Proxy** encaminha:
- `/api/auth/*` → serviço `auth:4001`
- `/api/pagamentos/*` → serviço `pagamentos:4002`
- qualquer outra rota → `frontend:3000`

## 📝 O que fazer
Abra o arquivo `exercicio19.js` e complete os `// TODO:`:
1. Complete `rotearRequisicao(url)` checando os prefixos `/api/auth` e `/api/pagamentos`, com fallback para `frontend:3000`.

## 💡 Dica
Use `url.startsWith('/api/auth')` e `url.startsWith('/api/pagamentos')`.

## ✅ Resultado esperado
```text
/api/auth/login -> auth:4001
/api/pagamentos/pix -> pagamentos:4002
/sobre -> frontend:3000
```
