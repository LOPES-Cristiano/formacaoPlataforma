// Exercício 18 — GitHub Actions Matrix Build
function expandirMatriz(osList, nodeVersions, exclude = []) {
  // TODO: Gere todas as combinações { os, node } excluindo as que constam em exclude
  return [];
}

const jobs = expandirMatriz(
  ["ubuntu-latest", "windows-latest", "macos-latest"],
  [20, 22],
  [{ os: "macos-latest", node: 20 }]
);

console.log("Total de jobs:", jobs.length);
for (const j of jobs) {
  console.log(`${j.os} @ Node ${j.node}`);
}
