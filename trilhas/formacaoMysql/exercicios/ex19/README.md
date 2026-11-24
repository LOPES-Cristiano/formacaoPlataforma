# Exercício 19 — Concatenar colunas de texto com CONCAT

## Objetivo
Montar uma coluna formatada no padrão `Nome - Cidade/UF` para cada cliente.

## Conceito (Aprenda antes de codar)
No MySQL, a função `CONCAT(str1, str2, ...)` une duas ou mais strings e colunas em um único texto contínuo.

## O que fazer
1. Use `CONCAT(nome, ' - ', cidade, '/', estado)` com o alias `cliente_local`.
2. Consulte a tabela `clientes`.
3. Execute e observe o texto combinado para cada registro.

## Dica
Lembre-se de incluir espaços dentro dos literais de separação (como `' - '`) para que as palavras não fiquem grudadas.

## Resultado esperado
```text
cliente_local                   
--------------------------------
Ana Silva - São Paulo/SP        
Bruno Costa - Curitiba/PR       
Carla Mendes - Belo Horizonte/MG
Diego Rocha - São Paulo/SP      
Elena Souza - Rio de Janeiro/RJ 
Felipe Lima - Curitiba/PR       
(6 linhas)
```
