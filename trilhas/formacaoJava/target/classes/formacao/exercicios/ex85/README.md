# Exercício 85 — `Optional<T>` na Prática — Adeus ao `null` Espalhado

## 🎯 Objetivo
Modelar retornos potencialmente ausentes de forma explícita com `Optional<T>`, encadeando `filter`, `map`, `orElse` e `orElseThrow` sem `if (x != null)` aninhados.

## 📖 Conceito (Aprenda antes de codar)
No Exercício 68, nosso método `buscarPorCodigo` retornava `null` quando não encontrava o produto. O perigo disso é que a assinatura `Produto buscarPorCodigo(...)` não obriga quem chama a lembrar que a resposta pode vir vazia — um descuido e explode `NullPointerException` em produção!

O **`Optional<T>`** funciona como um contêiner explícito de retorno que pode conter **1 valor** (`Optional.of(valor)`) ou estar **vazio** (`Optional.empty()`, ou `Optional.ofNullable(possivelNull)`). O segredo do bom uso de `Optional` é **nunca chamar `.get()` às cegas**, e sim operar sobre a caixa de forma fluente:
- **`.filter(condicao)`**: se o valor dentro da caixa não cumprir a regra, vira `Optional.empty()` automaticamente!
- **`.map(transformacao)`**: transforma o valor interno apenas se estiver presente.
- **`.orElse(valorPadrao)`**: desempacota o valor ou entrega um padrão seguro.
- **`.orElseThrow(() -> new ...)`**: desempacota o valor ou lança uma exceção clara na hora!

```java
String email = repositorio.buscarPorLogin(login)
    .filter(Usuario::ativo)
    .map(u -> u.email().toUpperCase())
    .orElse("SEM-EMAIL-ATIVO");
```

## 📝 O que fazer
1. Implemente `Optional<Usuario> buscarPorLogin(Map<String, Usuario> base, String login)` retornando `Optional.ofNullable(base.get(login))`.
2. Implemente `String obterEmailAtivoOuPadrao(Map<String, Usuario> base, String login)` encadeando `buscarPorLogin`, `.filter(Usuario::ativo)`, `.map(Usuario::email)`, `.map(String::toUpperCase)` e `.orElse("SEM-EMAIL-ATIVO")`.
3. No `main`, teste `obterEmailAtivoOuPadrao` para `"ana"`, `"inativo"` e `"fantasma"`.
4. Em seguida, chame `buscarPorLogin(base, "fantasma").orElseThrow(() -> new IllegalArgumentException("Usuario nao encontrado: fantasma"))` dentro de um `try / catch`, imprimindo a mensagem capturada.

## 💡 Dica
Boa prática oficial dos arquitetos do Java: use `Optional<T>` **apenas como tipo de retorno de métodos**! Evite usá-lo em atributos de classes ou como parâmetro de métodos.

## ✅ Resultado esperado
```text
Login ana -> ANA@EMPRESA.COM
Login inativo -> SEM-EMAIL-ATIVO
Login fantasma -> SEM-EMAIL-ATIVO
Excecao controlada no orElseThrow: Usuario nao encontrado: fantasma
```
