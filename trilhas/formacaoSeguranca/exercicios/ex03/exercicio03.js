// Exercício 03 — Encoding (Base64) vs Hashing (SHA-256) vs Criptografia: Escolhendo a Ferramenta Certa
function escolherMecanismo({ precisaSegredo, precisaReverter }) {
  // TODO:
  // - Sem segredo -> "ENCODING_BASE64"
  // - Com segredo e sem reverter -> "HASH_UNIDIRECIONAL"
  // - Com segredo e precisando reverter -> "CRIPTOGRAFIA_AES_GCM"
  return "";
}

const cenarios = [
  { caso: "Enviar imagem pequena em JSON", precisaSegredo: false, precisaReverter: true },
  { caso: "Guardar senha de usuario no banco", precisaSegredo: true, precisaReverter: false },
  { caso: "Guardar chave de API de cliente para uso futuro", precisaSegredo: true, precisaReverter: true },
];

for (const c of cenarios) {
  console.log(`${c.caso} -> ${escolherMecanismo(c)}`);
}
