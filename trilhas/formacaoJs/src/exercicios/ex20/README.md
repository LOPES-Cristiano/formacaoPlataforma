# Exercício 20 — Memória — Cópia por Valor (Primitivos) vs Cópia por Referência (Objetos)

## 🎯 Objetivo
Distinguir como o motor V8 copia valores primitivos independentes vs ponteiros de referência de objetos no *heap*, evitando mutações colaterais com cópia rasa (`{ ...obj }`).

## 📖 Conceito (Aprenda antes de codar)
Entender como a memória se divide entre **Stack** (pilha rápida de tamanho fixo) e **Heap** (área dinâmica para estruturas mutáveis) esclarece metade dos bugs misteriosos de estado em JavaScript.

Quando você atribui um **tipo primitivo** (`let b = a`), o motor faz **cópia por valor**: o número ou booleano é duplicado em outro endereço independente. Alterar `b` jamais afeta `a`.

Já quando você cria um **objeto** (`const original = { plano: "free" }`), o objeto em si mora no **Heap**, e a constante `original` guarda apenas o **endereço de memória (referência/ponteiro)** dele! Se você fizer `const atalho = original`, ambos os nomes apontam para o **mesmíssimo objeto no Heap**: mudar `atalho.plano = "pro"` altera `original.plano` instantaneamente! (E note que `const` não impede mutar propriedades internas do objeto — `const` trava apenas o ponteiro da variável, não o conteúdo do Heap!). Para editar sem afetar o original, criamos um novo objeto clonando suas propriedades de 1º nível com *spread* (`const clone = { ...original }`).

```javascript
// Cenário análogo: configuração base vs cópia independente
const temaBase = { cor: "azul" };
const referencia = temaBase;
referencia.cor = "escuro"; // Altera temaBase também!

const copiaIndependente = { ...temaBase };
copiaIndependente.cor = "verde"; // Não afeta temaBase!
console.log(temaBase.cor, copiaIndependente.cor); // "escuro" "verde"
```

## 📝 O que fazer
1. Demonstre a cópia por valor: declare `let limiteOriginal = 5;`, copie `let limiteCopia = limiteOriginal;` e altere `limiteCopia = 10;`.
2. Demonstre o compartilhamento de referência: crie `const perfilOriginal = { plano: "free" };`, faça `const mesmaReferencia = perfilOriginal;` e altere `mesmaReferencia.plano = "pro";`.
3. Crie uma cópia rasa independente `const perfilClonado = { ...perfilOriginal };`, altere `perfilClonado.plano = "enterprise";` e imprima as três linhas comprovando o estado final de cada variável.

## 💡 Dica
O operador spread `{ ...obj }` cria uma **cópia rasa (*shallow copy*)**: se houver objetos aninhados dentro dele (ex.: `usuario.endereco.cidade`), o objeto interno continua compartilhando referência! Para clonar estruturas profundamente aninhadas no Node.js moderno, existe a função nativa `structuredClone(obj)`.

## ✅ Resultado esperado
```text
Primitivos -> original: 5 | cópia: 10
Após mutação por referência -> perfilOriginal.plano: pro
Após mutação no clone spread -> perfilOriginal.plano: pro | perfilClonado.plano: enterprise
```
