# Exercício 36 — Escopo Léxico e *Closures* (Funções com Memória Privada)

## 🎯 Objetivo
Construir uma fábrica baseada em *Closure*, compreendendo como funções internas preservam variáveis privadas no *heap* após o término da função externa.

## 📖 Conceito (Aprenda antes de codar)
Em condições normais, quando uma função termina de rodar, suas variáveis locais desaparecem junto com seu *frame* da Call Stack. Porém, o que acontece quando uma função externa **cria e retorna uma função interna** que continua usando uma variável declarada lá dentro? Nasce uma ***Closure* (fechamento léxico)**!

**Como o motor V8 faz essa mágica por baixo dos panos?** Toda função em JS carrega um ponteiro oculto `[[Environment]]` apontando para o escopo léxico onde ela foi escrita. Quando o V8 percebe que a função retornada referencia `let contador`, ele move `contador` da pilha temporária para uma célula persistente no **Heap (*Context*)**.

O resultado é **encapsulamento funcional puro**: nenhum código externo consegue fazer `gerador.contador = 9999` porque `contador` não é propriedade de objeto — ele só pode ser lido ou alterado pelas funções que nasceram naquele mesmo escopo! E cada chamada da fábrica cria uma memória 100% isolada.

```javascript
// Cenário análogo: cofre de senhas de atendimento independentes
function criarPainelSenhas(sigla) {
  let atual = 0; // Variável privada preservada por Closure!
  return () => {
    atual++;
    return `${sigla}-${atual}`;
  };
}
const filaPreferencial = criarPainelSenhas("PREF");
console.log(filaPreferencial()); // "PREF-1"
console.log(filaPreferencial()); // "PREF-2"
```

## 📝 O que fazer
1. Implemente `function criarGeradorProtocolo(prefixo, numeroInicial = 0)` contendo uma variável local privada `let sequencial = numeroInicial;`.
2. Retorne um objeto com dois métodos: `emitir()` (incrementa `sequencial` em `1` e retorna `` `${prefixo}-${sequencial}` ``) e `consultarUltimo()` (retorna apenas o número `sequencial` atual sem alterar nada).
3. Crie dois geradores independentes: `geradorNF = criarGeradorProtocolo("NF", 100)` e `geradorChamado = criarGeradorProtocolo("CHM", 0)`. Emita duas notas em `geradorNF`, um chamado em `geradorChamado` e imprima também a consulta final de ambos.

## 💡 Dica
Repare que se você tentar acessar `geradorNF.sequencial` diretamente fora da função, o retorno será `undefined`! Hooks do React (como `useState`), middlewares do Express e módulos inteiros em JavaScript funcionam graças a *Closures*.

## ✅ Resultado esperado
```text
1ª emissão NF: NF-101
2ª emissão NF: NF-102
1ª emissão Chamado: CHM-1
Estado isolado -> último NF: 102 | último Chamado: 1
```
