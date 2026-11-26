function escapeHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const payloads = [
  "<script>alert(1)</script>",
  '<img src=x onerror="roubarCookie()">',
  "Ola, Joao & Maria!",
];

for (const p of payloads) {
  console.log(escapeHtml(p));
}
