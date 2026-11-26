// Exercício 18 — Validação de Webhook com HMAC-SHA256
const crypto = require("node:crypto");

function assinarWebhook(payload, segredo) {
  // TODO: Retorne o HMAC-SHA256 em hex
  return "";
}

function webhookValido(payload, assinaturaRecebida, segredo) {
  // TODO: Recalcule o HMAC e compare com timingSafeEqual
  return false;
}

const segredo = "whsec_chave_secreta";
const payloadOriginal = '{"pedido":10,"valor":100}';
const payloadAdulterado = '{"pedido":10,"valor":1}';
const assinatura = assinarWebhook(payloadOriginal, segredo);

console.log("Webhook original:", webhookValido(payloadOriginal, assinatura, segredo) ? "AUTENTICO" : "REJEITADO");
console.log("Webhook adulterado:", webhookValido(payloadAdulterado, assinatura, segredo) ? "AUTENTICO" : "REJEITADO");
