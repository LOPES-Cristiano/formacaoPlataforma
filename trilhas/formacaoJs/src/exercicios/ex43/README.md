# Exercício 43 — Métodos e Propriedades `static` (Utilitários e Fábricas da Classe)

## 🎯 Objetivo
Utilizar membros `static` pertencentes à própria classe (e não às instâncias individuais) para constantes globais de domínio, contadores e *Static Factory Methods*.

## 📖 Conceito (Aprenda antes de codar)
Você já usou `Math.round()`, `Number.isNaN()` e `Object.keys()` sem nunca escrever `new Math()` ou `new Number()`. Como esses métodos existem direto no nome da classe? Graças ao modificador **`static`**!

**Onde membros `static` moram na memória?** Enquanto métodos normais ficam em `TokenAcesso.prototype` (acessados pelas instâncias criadas com `new`), propriedades e métodos marcados com `static` ficam pendurados **diretamente na função construtora `TokenAcesso`**! Tentar chamar `meuToken.obterTotalEmitidos()` em uma instância dá `TypeError`, pois o método pertence à coletividade da classe, não a um objeto individual.

Na prática profissional, `static` resolve três padrões essenciais:
1. **Constantes da classe**: `static DURACAO_PADRAO_MIN = 60;`
2. **Estado coletivo privado**: `static #totalEmitidos = 0;`
3. **Métodos Fábrica (*Static Factory Methods*)**: métodos expressivos como `TokenAcesso.criarTemporarioCurto(usuario)` que encapsulam configurações pré-definidas muito mais legíveis que vários argumentos misteriosos no `new`!

```javascript
// Cenário análogo: fábrica estática de cupons promocionais
class Cupom {
  static #emitidos = 0;
  constructor(codigo, percentual) {
    this.codigo = codigo;
    this.percentual = percentual;
    Cupom.#emitidos++;
  }
  static criarBoasVindas() {
    return new Cupom("BEMVINDO", 10);
  }
  static total() {
    return Cupom.#emitidos;
  }
}
```

## 📝 O que fazer
1. Crie `class TokenAcesso` com `static DURACAO_PADRAO_MIN = 60;` e `static #totalEmitidos = 0;`.
2. No `constructor(usuario, duracaoMin = TokenAcesso.DURACAO_PADRAO_MIN)`, salve `this.usuario` e `this.duracaoMin` e incremente `TokenAcesso.#totalEmitidos++`. Adicione o método de instância `descrever()` retornando `` `Token de ${this.usuario} (expira em ${this.duracaoMin} min)` ``.
3. Adicione os métodos estáticos `static criarTemporarioCurto(usuario)` (retornando `new TokenAcesso(usuario, 15)`) e `static obterTotalEmitidos()` (retornando `TokenAcesso.#totalEmitidos`). Crie um token padrão para `"alice"` e um curto via fábrica para `"bob"`, imprimindo as descrições e o total emitido.

## 💡 Dica
Dentro de um método ou construtor, acesse campos estáticos privados usando sempre **o nome explícito da classe** (`TokenAcesso.#totalEmitidos`), nunca `this.#totalEmitidos` — pois dentro do `constructor`, `this` aponta para a instância, que não possui o campo estático!

## ✅ Resultado esperado
```text
Token de alice (expira em 60 min)
Token de bob (expira em 15 min)
Total de tokens emitidos pela classe: 2
```
