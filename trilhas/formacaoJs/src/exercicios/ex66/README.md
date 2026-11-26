# Exercício 66 — *Destructuring* de Arrays e Objetos com Valores Padrão e Renomeação

## 🎯 Objetivo
Extrair dados posicionais de arrays e propriedades aninhadas de objetos usando desestruturação com pulo de índices, *rest*, renomeação e valores padrão.

## 📖 Conceito (Aprenda antes de codar)
A **desestruturação (*destructuring*)** permite desempacotar valores de arrays e propriedades de objetos diretamente em variáveis locais com uma sintaxe espelhada. Em **arrays**, a extração é guiada pela **posição**: vírgulas vazias (`, ,`) pulam elementos indesejados, e `...resto` captura a cauda restante em um novo array.

Em **objetos**, a extração é guiada pelo **nome da propriedade**, independentemente da ordem! Podemos **renomear** a variável local com `chaveOriginal: novoNome`, definir um **valor padrão** com `=` (acionado apenas quando a propriedade é `undefined`) e até desestruturar objetos aninhados em uma só expressão ou direto na assinatura de parâmetros de funções.

```js
const [primeiro, , terceiro, ...outros] = [10, 20, 30, 40, 50];
const { usuario: login, perfil = "LEITOR", local: { uf } } = {
  usuario: "bia",
  local: { uf: "SP" },
};
```

## 📝 O que fazer
1. Desestruture o array `metricas` (`[99.95, 42, 120, 85, 60]`) extraindo o 1º item como `sla`, pulando o 2º item, extraindo o 3º como `picoRps` e capturando o restante em `...amostrasFinais`.
2. Desestruture o objeto `payloadCliente` extraindo `nome` renomeado para `nomeCliente`, `plano` com valor padrão `"GRATUITO"`, `cupom` com valor padrão `"SEM_CUPOM"` e, de dentro de `endereco`, os campos `cidade` e `uf`.
3. Crie uma função `formatarTag({ id, ativo = true })` que receba um objeto desestruturado nos parâmetros e retorne `"ID#<id> [ATIVO]"` ou `"ID#<id> [INATIVO]"`.
4. Imprima as 3 linhas conforme o resultado esperado, chamando `formatarTag(payloadCliente)` na última linha.

## 💡 Dica
Cuidado com valores padrão na desestruturação (`cupom = "SEM_CUPOM"`): igual aos parâmetros padrão de função, o fallback só entra em ação quando o valor é estritamente `undefined`! Se a API enviar `cupom: null`, a variável receberá `null`.

## ✅ Resultado esperado
```text
SLA: 99.95% | Pico: 120 rps | Restantes: 85, 60
Cliente: Marina Costa | Plano: PRO | Cupom: SEM_CUPOM | Local: Curitiba/PR
Tag gerada: ID#501 [ATIVO]
```
