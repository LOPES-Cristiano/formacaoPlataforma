# Exercício 34 — Kubernetes Service & Ingress

## 🎯 Objetivo
Validar a conectividade entre um **Ingress** (tráfego externo HTTP/HTTPS) e os **Services** internos do cluster Kubernetes.

## 📖 Conceito (Aprenda antes de codar)
No Kubernetes, um **Ingress** mapeia host + path (ex: `api.loja.com/pagamentos`) para um **Service** interno (`pagamentos-svc`) e porta.
Um erro clássico em produção é o Ingress apontar para um nome de Service ou porta que não existe — quebrando com `503 Service Temporarily Unavailable`.

## 📝 O que fazer
Abra o arquivo `exercicio34.js` e complete os `// TODO:`:
1. Complete `validarIngress(ingressRules, services)`.
2. Para cada regra `{ path, serviceName, servicePort }`, procure um serviço em `services` com o mesmo `name` e `port`.
3. Retorne um array de strings: `"<path> -> OK"` se encontrar correspondência, ou `"<path> -> ERRO_BACKEND_NAO_ENCONTRADO"` caso contrário.

## 💡 Dica
Use `services.some((s) => s.name === regra.serviceName && s.port === regra.servicePort)`.

## ✅ Resultado esperado
```text
/users -> OK
/payments -> OK
/legacy -> ERRO_BACKEND_NAO_ENCONTRADO
```
