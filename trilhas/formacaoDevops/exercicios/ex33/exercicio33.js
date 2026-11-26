// Exercício 33 — Manifest Kubernetes Deployment
function criarDeployment({ nome, imagem, replicas, porta }) {
  // TODO: Retorne o objeto manifest completo de um Kubernetes Deployment apps/v1
  return {};
}

const dep = criarDeployment({
  nome: "api-catalogo",
  imagem: "registry.io/catalogo:1.4.0",
  replicas: 3,
  porta: 8080,
});

const c = dep.spec?.template?.spec?.containers?.[0];
console.log(`Kind: ${dep.kind} (${dep.apiVersion})`);
console.log(`App: ${dep.metadata?.name} | Replicas: ${dep.spec?.replicas}`);
console.log(`Imagem: ${c?.image} | Porta: ${c?.ports?.[0]?.containerPort}`);
console.log(`Limits: cpu=${c?.resources?.limits?.cpu} memory=${c?.resources?.limits?.memory}`);
