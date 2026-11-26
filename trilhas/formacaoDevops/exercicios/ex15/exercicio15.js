// Exercício 15 — Semantic Versioning (SemVer)
function bumpVersao(atual, tipo) {
  let [major, minor, patch] = atual.split(".").map(Number);
  // TODO: Atualize major, minor ou patch conforme `tipo` ("major" | "minor" | "patch")
  return `${major}.${minor}.${patch}`;
}

console.log("patch:", bumpVersao("1.4.2", "patch"));
console.log("minor:", bumpVersao("1.4.2", "minor"));
console.log("major:", bumpVersao("1.4.2", "major"));
