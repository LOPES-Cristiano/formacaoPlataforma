# Exercício 37 — Objetos Literais, Shorthand, Propriedades Computadas e Métodos

## 🎯 Objetivo
Construir objetos literais idiomáticos no padrão ES6+ aproveitando *property shorthand*, chaves computadas `[expressao]` e sintaxe concisa de métodos.

## 📖 Conceito (Aprenda antes de codar)
Objetos são coleções dinâmicas de pares **chave-valor** que agrupam dados relacionados (propriedades) e comportamentos (métodos). Por baixo dos panos, o motor V8 otimiza objetos literais criando *Hidden Classes (Shapes)* internas para acessar cada propriedade em tempo constante ultrarrápido.

A partir do ES6, três recursos deixaram a criação de objetos literais muito mais limpa:
1. **Property Shorthand**: quando o nome da variável é idêntico ao nome da chave desejada (`codigo: codigo`), basta escrever `{ codigo, regiao }`!
2. **Propriedades Computadas (`[expressao]: valor`)**: colocar colchetes na chave avalia a expressão em tempo de execução para definir o nome da propriedade dinamicamente (ex.: `[`meta_${ambiente}`]: "ativo"`).
3. **Métodos Concisos**: em vez de `descrever: function() { ... }`, escrevemos direto `descrever() { ... }`.

```javascript
// Cenário análogo: montando telemetria de container com sintaxe ES6+
const servico = "autenticacao";
const sufixoChave = "regiao_cloud";

const container = {
  servico, // Shorthand para servico: servico
  [sufixoChave]: "us-east-1", // Chave computada!
  resumo() {
    return `Serviço ${this.servico} em ${this.regiao_cloud}`;
  }
};
console.log(container.resumo());
```

## 📝 O que fazer
1. Mantenha as constantes `codigo = "SRV-01"`, `regiao = "sa-east-1"`, `nomeChaveDinamica = "ambiente_execucao"` e `valorAmbiente = "producao"`.
2. Crie o objeto literal `noCluster` usando *shorthand* para `codigo` e `regiao`, chave computada `[nomeChaveDinamica]: valorAmbiente`, propriedade `requisicoesAtivas: 120` e método conciso `gerarStatus()` retornando `` `[${this.codigo}] Região ${this.regiao} (${this.requisicoesAtivas} reqs)` ``.
3. Imprima o valor de `noCluster.ambiente_execucao` e o retorno de `noCluster.gerarStatus()`.

## 💡 Dica
Você também pode ler propriedades dinamicamente após criar o objeto usando colchetes: `noCluster[nomeChaveDinamica]` retorna `"producao"`! Já `noCluster.nomeChaveDinamica` (com ponto) procuraria uma chave literal chamada `"nomeChaveDinamica"` e daria `undefined`.

## ✅ Resultado esperado
```text
Propriedade computada (ambiente_execucao): producao
Status do nó: [SRV-01] Região sa-east-1 (120 reqs)
```
