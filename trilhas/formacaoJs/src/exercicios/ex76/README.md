# Exercício 76 — Imutabilidade Defensiva com `Object.freeze`

## 🎯 Objetivo
Bloquear mutações acidentais em constantes de configuração usando `"use strict"`, `Object.freeze` e congelamento recursivo (*deep freeze*).

## 📖 Conceito (Aprenda antes de codar)
Declarar um objeto com `const config = { ... }` impede apenas reatribuir a variável `config = outroObjeto`, mas **não impede** alterar suas propriedades internas (`config.taxa = 0`)! Para tornar o próprio objeto imutável em tempo de execução, usamos `Object.freeze(obj)`, que trava adição, remoção e alteração de propriedades de 1º nível.

Dois detalhes fundamentais diferenciam iniciantes de seniores ao usar `Object.freeze`:
1. **Modo Estrito (`"use strict"`)**: sem modo estrito, tentar alterar um objeto congelado falha em silêncio; com `"use strict"` (ou dentro de classes/ES Modules), o JS lança imediatamente um `TypeError` explícito!
2. **Congelamento Raso (*Shallow Freeze*)**: `Object.freeze(obj)` congela apenas o primeiro nível! Objetos aninhados (`obj.rede.porta`) continuam editáveis a menos que você congele recursivamente cada sub-objeto (*deep freeze*).

```js
"use strict";
function congelarProfundo(alvo) {
  if (alvo && typeof alvo === "object") {
    for (const valor of Object.values(alvo)) congelarProfundo(valor);
    Object.freeze(alvo);
  }
  return alvo;
}
```

## 📝 O que fazer
1. Mantenha `"use strict";` na primeira linha do arquivo para que qualquer tentativa de mutação em objeto congelado lance `TypeError`.
2. Demonstre o limite do `Object.freeze` raso em `configRasa = Object.freeze({ env: "prod", seguranca: { mfa: true } })`: mostre com `Object.isFrozen` que `configRasa` está congelada (`true`), mas `configRasa.seguranca` não (`false`).
3. Implemente `congelarProfundo(obj)` percorrendo recursivamente `Object.values(obj)` quando `obj !== null && typeof obj === "object"` e aplicando `Object.freeze(obj)`.
4. Aplique `congelarProfundo` em `configSegura`, confirme `Object.isFrozen(configSegura.seguranca)` (`true`) e capture em um `try/catch` a tentativa ilegal `configSegura.seguranca.mfa = false`, imprimindo `Mutacao bloqueada: TypeError` (usando `erro.name`).

## 💡 Dica
Lembre-se de checar `obj !== null && typeof obj === "object"` na função recursiva! Em JavaScript, `typeof null === "object"` por legado histórico, então testar apenas `typeof` faria `Object.values(null)` disparar erro.

## ✅ Resultado esperado
```text
Raso -> raiz congelada: true | aninhado congelado: false
Profundo -> raiz congelada: true | aninhado congelado: true
Mutacao bloqueada: TypeError | mfa permanece: true
```
