# Exercício 17 — Anatomia e Validação de Token Bearer / JWT (Payload, Expiração e Assinatura)

## 🎯 Objetivo
Implementar a emissão e validação criptográfica (`HMAC-SHA256`) de um token estilo JWT no cabeçalho `Authorization: Bearer ...`, bloqueando adulteração de *payload* e tokens expirados.

## 📖 Conceito (Aprenda antes de codar)
Em APIs REST *stateless* com **Spring Security** (`SecurityFilterChain` com `oauth2ResourceServer(oauth2 -> oauth2.jwt(...))` ou um `OncePerRequestFilter`), o cliente envia a cada chamada o cabeçalho `Authorization: Bearer <header>.<payload>.<signature>`.

Um erro gravíssimo de iniciantes é achar que o JWT é criptografado. **Não é!** O Header e o Payload são apenas codificados em **Base64Url** — qualquer pessoa pode colar no navegador, ler o conteúdo, trocar `"role=CLIENTE"` para `"role=ADMIN"` e codificar de volta!

O que impede essa fraude é a **3ª parte do JWT (Assinatura HMAC-SHA256 / RSA)**:

```text
assinatura = HMAC_SHA256( headerBase64 + "." + payloadBase64 , CHAVE_SECRETA_DO_SERVIDOR )
```

Como o invasor não conhece a `CHAVE_SECRETA_DO_SERVIDOR`, qualquer bit alterado no *payload* invalida a assinatura imediatamente! Somente **após** comprovar que a assinatura é autêntica é que o filtro confia nos dados do *payload* e verifica se `agora < exp` (expiração).

## 📝 O que fazer
1. Em `FiltroJwt.autenticar(String authHeader, long agoraEpoch)`: valide se `authHeader != null && authHeader.startsWith("Bearer ")`; caso contrário, retorne `"401 UNAUTHORIZED | Header Bearer ausente"`.
2. Extraia o token após `"Bearer "` e divida por ponto (`token.split("\\.")`). Se `partes.length != 3`, retorne `"401 UNAUTHORIZED | Estrutura JWT invalida"`.
3. Recalcule `String assinaturaEsperada = assinarHmac(partes[0] + "." + partes[1]);` e compare em tempo constante (`MessageDigest.isEqual`) com `partes[2]`. Se divergir, retorne `"401 UNAUTHORIZED | Assinatura invalida (token adulterado)"`.
4. Com a assinatura validada, decodifique `partes[1]` via `decodificarUrl(partes[1])` e use `extrairCampo(payload, ...)` para ler `sub`, `role` e `exp` (`Long.parseLong`). Se `agoraEpoch >= exp`, retorne `"401 UNAUTHORIZED | Token expirado"`; senão retorne `"200 OK | sub=" + sub + " | role=" + role`.

## 💡 Dica
Sempre valide a assinatura criptográfica **antes** de confiar ou processar qualquer campo do payload! **Erro clássico de produção em Spring Boot:** deixar a chave `jwt.secret` fraca ou chumbada no `application.properties` versionado no GitHub público — use sempre variáveis de ambiente (`${JWT_SECRET}`) com pelo menos 256 bits de entropia.

## ✅ Resultado esperado
```text
Token integro  -> 200 OK | sub=marina | role=CLIENTE
Token fraudado -> 401 UNAUTHORIZED | Assinatura invalida (token adulterado)
Token expirado -> 401 UNAUTHORIZED | Token expirado
Sem Bearer     -> 401 UNAUTHORIZED | Header Bearer ausente
```
