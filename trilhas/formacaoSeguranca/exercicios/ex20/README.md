# Exercício 20 — Corrigindo IDOR (Broken Object Level Authorization)

## 🎯 Objetivo
Impedir que um usuário acesse pedidos de outro usuário apenas trocando o ID na URL.

## 📖 Conceito (Aprenda antes de codar)
**IDOR (OWASP API1)** é a vulnerabilidade #1 em APIs modernas: o sistema checa se você está *logado*, mas esquece de checar se o recurso solicitado **pertence a você** (ou se você é `admin`).

## 📝 O que fazer
Abra o arquivo `exercicio20.js` e complete os `// TODO:`:
1. Corrija `obterPedido(usuario, pedidoId)` retornando `403 FORBIDDEN` se `pedido.ownerId !== usuario.id && usuario.role !== 'admin'`.

## 💡 Dica
Verifique primeiro se o pedido existe (`404 NOT_FOUND`) e depois a autorização (`403 FORBIDDEN`).

## ✅ Resultado esperado
```text
Dono acessando proprio pedido: 200 OK
Outro usuario tentando IDOR: 403 FORBIDDEN
Admin acessando pedido: 200 OK
```
