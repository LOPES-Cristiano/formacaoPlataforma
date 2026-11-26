const crypto = require("node:crypto");

function assinarWebhook(payload, segredo) {
  return crypto.createHmac("sha256", segredo).update(payload).digest("hex");
}

function webhookValido(payload, assinaturaRecebida, segredo) {
  const esperada = assinarWebhook(payload, segredo);
  const bufA = Buffer.from(esperada, "utf-8");
  const bufB = Buffer.from(String(assinaturaRecebida), "utf-8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

const segredo = "whsec_chave_secreta";
const payloadOriginal = '{"pedido":10,"valor":100}';
const payloadAdulterado = '{"pedido":10,"valor":1}';
const assinatura = assinarWebhook(payloadOriginal, segredo);

console.log("Webhook original:", webhookValido(payloadOriginal, assinatura, segredo) ? "AUTENTICO" : "REJEITADO");
console.log("Webhook adulterado:", webhookValido(payloadAdulterado, assinatura, segredo) ? "AUTENTICO" : "REJEITADO");
