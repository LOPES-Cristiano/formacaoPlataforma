// Exercício 06 — Defesa contra XSS (HTML Escaping)
function escapeHtml(texto) {
  // TODO: Escape &, <, >, " e ' na ordem correta
  return String(texto);
}

const payloads = [
  "<script>alert(1)</script>",
  '<img src=x onerror="roubarCookie()">',
  "Ola, Joao & Maria!",
];

for (const p of payloads) {
  console.log(escapeHtml(p));
}
