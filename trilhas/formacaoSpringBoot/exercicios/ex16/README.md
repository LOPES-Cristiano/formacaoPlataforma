# Exercício 16 — Armazenamento Seguro de Senhas com Salt + SHA-256 (Nunca Texto Puro!)

## 🎯 Objetivo
Implementar codificação unidirecional de senhas com `Salt` exclusivo por usuário, `SHA-256` e comparação em tempo constante (`MessageDigest.isEqual`), espelhando o `PasswordEncoder` do Spring Security.

## 📖 Conceito (Aprenda antes de codar)
Guardar senhas em texto puro no banco é negligência grave; mas aplicar apenas `SHA-256(senha)` sem *Salt* também é vulnerável a **Rainbow Tables**: se Ana e Bruno escolherem `"Senha@123"`, ambos terão o exato mesmo hash no banco — se o atacante descobrir um, descobre todos!

No **Spring Security**, injetamos o bean `PasswordEncoder` (geralmente `BCryptPasswordEncoder` ou `Argon2PasswordEncoder`):

```java
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder(); // Gera um Salt aleatorio embutido em cada hash!
}

// No cadastro:
String hashSalvo = passwordEncoder.encode(dto.senhaPura());
// No login:
boolean autenticado = passwordEncoder.matches(dto.senhaDigitada(), usuario.getSenhaHash());
```

Como o `matches` funciona sem "descriptografar" a senha (já que hash não tem volta)?
1. No cadastro, concatenamos um **Salt** único do usuário à senha, calculamos o hash e salvamos no formato `salt$hashHex`.
2. No login, extraímos o `salt` antes do `$`, recalculamos o hash com a senha digitada e comparamos os bytes em **tempo constante** (`MessageDigest.isEqual`) para evitar *Timing Attacks*!

## 📝 O que fazer
1. Em `CodificadorSenha.codificar(String senhaPura, String salt)`: calcule o digest `SHA-256` da string `salt + ":" + senhaPura` (em `StandardCharsets.UTF_8`), converta para hexadecimal minúsculo com `HexFormat.of().formatHex(bytes)` e retorne `salt + "$" + hashHex`.
2. Em `CodificadorSenha.verificar(String senhaDigitada, String registroArmazenado)`: se qualquer parâmetro for nulo ou `registroArmazenado` não contiver `"$"`, retorne `false`.
3. Separe `registroArmazenado` pelo caractere `'$'` (`split("\\$", 2)`), recalcule o registro esperado usando o `salt` extraído (`partes[0]`) e retorne `MessageDigest.isEqual(esperado.getBytes(StandardCharsets.UTF_8), registroArmazenado.getBytes(StandardCharsets.UTF_8))`.

## 💡 Dica
A classe nativa `java.util.HexFormat` (Java 17+) converte `byte[]` em hexadecimal em uma única linha limpa! Em produção real com Spring Security, prefira `BCrypt` ou `Argon2` ao `SHA-256` puro, pois eles aplicam fator de custo (*work factor*) deliberadamente lento contra placas de vídeo (GPUs) de força bruta. **Erro clássico de produção em Spring Boot:** instanciar `BCryptPasswordEncoder` mas comparar `encoder.encode(digitada).equals(hashDoBanco)` no login — isso **sempre dá `false`** porque cada chamada a `encode()` sorteia um Salt diferente! Use sempre `encoder.matches(digitada, hashDoBanco)`.

## ✅ Resultado esperado
```text
Senha pura aparece no banco? false
Mesma senha gerou hashes identicos para Ana e Bruno? false
Login Ana (senha correta): true
Login Ana (senha incorreta): false
Login Bruno (senha correta): true
```
