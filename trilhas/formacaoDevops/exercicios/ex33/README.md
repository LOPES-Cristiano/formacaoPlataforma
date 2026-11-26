# Exercício 33 — Manifest Kubernetes Deployment

## 🎯 Objetivo
Construir e validar um objeto de **Kubernetes Deployment** garantindo réplicas, imagem versionada e limites de recursos (`requests` e `limits`).

## 📖 Conceito (Aprenda antes de codar)
Um `Deployment` gerencia ReplicaSets e atualizações rolling no Kubernetes. Boas práticas de produção exigem:
- `apiVersion: "apps/v1"` e `kind: "Deployment"`
- `replicas >= 2` para alta disponibilidade
- `resources.requests` e `resources.limits` definidos para evitar *noisy neighbors* e OOMKills inesperados.

## 📝 O que fazer
Abra o arquivo `exercicio33.js` e complete os `// TODO:`:
1. Complete `criarDeployment({ nome, imagem, replicas, porta })` retornando o objeto manifest com `apiVersion: "apps/v1"`, `kind: "Deployment"`, `metadata: { name: nome }` e `spec` contendo `replicas`, `selector.matchLabels.app = nome` e `template.spec.containers[0]` com `name`, `image`, `ports: [{ containerPort: porta }]` e `resources: { requests: { cpu: "100m", memory: "128Mi" }, limits: { cpu: "500m", memory: "256Mi" } }`.

## 💡 Dica
Siga a hierarquia padrão do Kubernetes: `spec -> template -> spec -> containers`.

## ✅ Resultado esperado
```text
Kind: Deployment (apps/v1)
App: api-catalogo | Replicas: 3
Imagem: registry.io/catalogo:1.4.0 | Porta: 8080
Limits: cpu=500m memory=256Mi
```
