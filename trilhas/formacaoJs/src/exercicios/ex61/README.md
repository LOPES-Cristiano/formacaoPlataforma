# Exercício 61 — Atualização Imutável com *Spread* (`[...arr]`, `{ ...obj }`) e `structuredClone`

## 🎯 Objetivo
Criar versões derivadas de arrays e objetos sem mutar o estado original, diferenciando cópia rasa (*shallow copy* com *spread*) de cópia profunda (*deep copy* com `structuredClone`).

## 📖 Conceito (Aprenda antes de codar)
Em aplicações modernas (APIs Node.js, Redux, React), alterar objetos compartilhados diretamente causa efeitos colaterais difíceis de rastrear. O operador **spread** (`...`) cria rapidamente uma nova casca copiando os elementos de primeiro nível: `[...portas, 9090]` para arrays ou `{ ...config, porta: 3000 }` para objetos (onde propriedades declaradas depois do spread sobrescrevem as anteriores).

Porém, o spread faz apenas uma **cópia rasa (*shallow copy*)**: objetos ou arrays aninhados lá dentro continuam apontando para a **mesma referência de memória**! Quando você precisa clonar e alterar estruturas aninhadas profundas com isolamento total, o Node.js oferece nativamente `structuredClone(valor)`, que duplica recursivamente todos os níveis de dados.

```js
const base = { app: "API", banco: { pool: 10 } };
const raso = { ...base, app: "Worker" }; // seguro apenas no 1º nível!
const profundo = structuredClone(base);
profundo.banco.pool = 50; // base.banco.pool continua sendo 10!
```

## 📝 O que fazer
1. A partir de `portasPadrao = [80, 443]`, crie `portasDev` de forma imutável usando spread para conter os itens de `portasPadrao` seguidos de `3000` e `8080`.
2. A partir de `configBase`, crie `configHomolog` com spread `{ ...configBase, ... }` sobrescrevendo `ambiente` para `"homologacao"` e `porta` para `3000`.
3. Use `structuredClone(configBase)` para criar `configStress`; em seguida, altere `configStress.ambiente = "stress"` e `configStress.limites.conexoes = 5000`.
4. Imprima as 4 linhas comprovando que `portasPadrao` e `configBase.limites.conexoes` (`100`) permaneceram intactos.

## 💡 Dica
Ao sobrescrever propriedades com spread, a **ordem importa**: `{ porta: 3000, ...configBase }` seria sobrescrito de volta pelo valor de `configBase.porta` (`8080`)! Coloque sempre `{ ...configBase, porta: 3000 }`. E lembre-se: `structuredClone` clona dados puros (objetos, arrays, `Date`, `Map`, `Set`), mas não clona funções/métodos.

## ✅ Resultado esperado
```text
Portas base: 80, 443 | Portas dev: 80, 443, 3000, 8080
Base: producao (8080) | conexoes=100
Homolog: homologacao (3000) | conexoes=100
Stress: stress (8080) | conexoes=5000
```
