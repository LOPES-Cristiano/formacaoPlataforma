# Exercício 18 — Integridade de Webhooks com Assinatura HMAC-SHA256

## 🎯 Objetivo
Verificar se um webhook de pagamento foi realmente enviado pelo provedor e não adulterado no caminho.

## 📖 Conceito (Aprenda antes de codar)
Gateways como Stripe, Mercado Pago e GitHub enviam um header `X-Signature` com o **HMAC-SHA256** do corpo da requisição usando um segredo compartilhado.
Se alguém alterar 1 único centavo no payload, o HMAC não bate e o webhook é rejeitado!

## 📝 O que fazer
Abra o arquivo `exercicio18.js` e complete os `// TODO:`:
1. Complete `assinarWebhook(payload, segredo)` com `crypto.createHmac('sha256', segredo).update(payload).digest('hex')`.
2. Complete `webhookValido(payload, assinaturaRecebida, segredo)` usando `crypto.timingSafeEqual`.

## 💡 Dica
Converta as strings hex para `Buffer.from(str, 'hex')` (checando se têm o mesmo tamanho) antes do `timingSafeEqual`.

## ✅ Resultado esperado
```text
Webhook original: AUTENTICO
Webhook adulterado: REJEITADO
```
