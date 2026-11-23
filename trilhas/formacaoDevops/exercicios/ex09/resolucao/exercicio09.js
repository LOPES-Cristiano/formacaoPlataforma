function bumpVersao(atual, tipo) {
  let [major, minor, patch] = atual.split(".").map(Number);
  if (tipo === "major") {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (tipo === "minor") {
    minor += 1;
    patch = 0;
  } else if (tipo === "patch") {
    patch += 1;
  }
  return `${major}.${minor}.${patch}`;
}

console.log("patch:", bumpVersao("1.4.2", "patch"));
console.log("minor:", bumpVersao("1.4.2", "minor"));
console.log("major:", bumpVersao("1.4.2", "major"));
