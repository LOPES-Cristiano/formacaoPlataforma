# Exercício 79 — *Text Blocks* (`"""`) e Limpeza Estruturada de Textos

## 🎯 Objetivo
Construir templates multi-linha legíveis com *Text Blocks* (`"""` + `.formatted`) e higienizar blocos de texto brutos com `.lines()`, `.strip()` e `.isBlank()`.

## 📖 Conceito (Aprenda antes de codar)
Quem já escreveu JSON, SQL ou HTML em versões antigas do Java lembra do sofrimento de escapar dezenas de aspas (`\"`) e colar `+ "\n"` em cada linha. Os ***Text Blocks* (`"""`)** do Java moderno permitem escrever blocos de texto em múltiplas linhas preservando quebras e **removendo automaticamente o recuo de indentação comum** alinhado pelas três aspas finais `"""`!

Além disso, o Java moderno trouxe métodos nativos na classe `String` muito superiores ao antigo `.trim()`:
- **`texto.strip()`**: remove espaços em branco nas pontas reconhecendo todo o padrão Unicode (não apenas caracteres ASCII `<= 32` como o velho `trim()`).
- **`texto.isBlank()`**: retorna `true` se a String for vazia `""` **ou** contiver apenas espaços/tabs!
- **`bloco.lines()`**: fatia um texto multi-linha linha por linha com elegância.
- **`template.formatted(...)`**: substitui marcadores `%s`, `%d` direto na String (ou `String.format(Locale.US, template, ...)` quando houver decimais `%.2f`!).

```java
String json = """
        {
          "servico": "%s",
          "ativos": %d
        }""".formatted("pagamentos", 3);
```

## 📝 O que fazer
1. Utilize o *Text Block* `brutoSensores` já declarado em `Exercicio79`, que contém espaços despadronizados e linhas em branco.
2. Percorra suas linhas (usando `brutoSensores.split("\\R")` ou `brutoSensores.lines().toList()`): ignore linhas onde `linha.isBlank()` for `true`; para as válidas, aplique `linha.strip().toUpperCase()` e guarde em uma `List<String> sensoresLimpos`.
3. Monte um *Text Block* JSON exatamente com a estrutura esperada contendo os campos `"lote"` (`"NORTE-01"`), `"totalSensores"` (`sensoresLimpos.size()`) e `"leituras"` (`sensoresLimpos.toString()`).
4. Imprima a quantidade higienizada seguida do bloco JSON gerado.

## 💡 Dica
Em um *Text Block*, colocar as três aspas de fechamento `"""` na mesma linha do último caractere evita adicionar um `\n` extra no final do texto; colocá-las na linha de baixo adiciona uma quebra final e define a margem esquerda do bloco!

## ✅ Resultado esperado
```text
Registros validos apos limpeza: 3
{
  "lote": "NORTE-01",
  "totalSensores": 3,
  "leituras": "[TEMP=24C, UMID=60%, PRESSAO=1013HPA]"
}
```
