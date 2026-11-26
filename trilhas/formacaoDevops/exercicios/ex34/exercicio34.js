// Exercício 34 — Kubernetes Service & Ingress
function validarIngress(ingressRules, services) {
  // TODO: Para cada regra, verifique se existe um Service com name e port correspondentes
  return [];
}

const services = [
  { name: "users-svc", port: 80 },
  { name: "payments-svc", port: 8080 },
];

const ingressRules = [
  { path: "/users", serviceName: "users-svc", servicePort: 80 },
  { path: "/payments", serviceName: "payments-svc", servicePort: 8080 },
  { path: "/legacy", serviceName: "legacy-svc", servicePort: 9000 },
];

for (const linha of validarIngress(ingressRules, services)) {
  console.log(linha);
}
