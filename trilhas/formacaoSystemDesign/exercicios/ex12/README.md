# Exercício 12 — Design de Feed de Notícias (Fan-out Híbrido)

## Objetivo

Implementar a estratégia de **Fan-out Híbrido** usada por redes sociais modernas: pré-materializar posts de usuários comuns (**Fan-out on Write**) e buscar posts de celebridades sob demanda (**Fan-out on Read**).

## Conceito

Se um usuário comum com 300 seguidores posta, copiar o ID do post para 300 caches de feed (**Fan-out on Write**) é instantâneo e deixa a leitura do feed em O(1). Mas se uma celebridade com 20 milhões de seguidores posta, fazer 20 milhões de escritas trava o cluster! A solução real é **híbrida**: acima de um limiar de seguidores, o post é mesclado na leitura (**Fan-out on Read**).

## O que fazer

1. Complete `escolherEstrategiaFanout(autor, limiarCelebridade)`.
2. Se `autor.seguidores >= limiarCelebridade`, retorne `{ modo: 'FANOUT_ON_READ', escritasImediatas: 1 }` (grava apenas na timeline do autor).
3. Caso contrário, retorne `{ modo: 'FANOUT_ON_WRITE', escritasImediatas: autor.seguidores }`.

## Dica

Compare `autor.seguidores >= limiarCelebridade` para decidir entre `FANOUT_ON_READ` (1 escrita) e `FANOUT_ON_WRITE` (`autor.seguidores` escritas).

## Resultado esperado

```text
@ana (450 seg) -> FANOUT_ON_WRITE | escritas=450
@dev_lucas (8500 seg) -> FANOUT_ON_WRITE | escritas=8500
@estrela_pop (5000000 seg) -> FANOUT_ON_READ | escritas=1
```
