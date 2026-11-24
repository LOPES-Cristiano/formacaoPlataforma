# Exercício 21 — Busca Avançada com `find` por Extensão e Tamanho

## 🎯 Objetivo
Localizar arquivos específicos em uma árvore de diretórios usando `find` com filtros de tipo (`-type f`), extensão (`-name`) e tamanho (`-size`).

## 📖 Conceito (Aprenda antes de codar)
Em servidores Linux em produção, encontrar logs gigantes ou arquivos temporários perdidos em subdiretórios é rotina diária de SRE/SysAdmin.
O comando `find` percorre diretórios recursivamente:
- `find ./dados -type f -name "*.log"` — busca apenas arquivos regulares com extensão `.log`.
- `-size +1k` — filtra arquivos maiores que 1 KB (`c` para bytes, `k` para KB, `M` para MB).
- `| sort` — garante saída ordenada e determinística.

## 📝 O que fazer
Abra o arquivo `exercicio21.sh` e complete os `# TODO:`:
1. Use `find ./projeto -type f -name "*.log" | sort` para listar todos os arquivos `.log`.
2. Use `find ./projeto -type f -name "*.log" -size +50c | sort` para listar apenas os logs maiores que 50 bytes.
3. Imprima os cabeçalhos `=== TODOS OS LOGS ===` e `=== LOGS GRANDES (>50B) ===` antes de cada busca.

## 💡 Dica
Combine `-type f`, `-name "*.log"` e `-size +50c` na mesma chamada do `find` e passe o resultado por `| sort`.

## ✅ Resultado esperado
```text
=== TODOS OS LOGS ===
./projeto/api/access.log
./projeto/api/debug.log
./projeto/worker/error.log
=== LOGS GRANDES (>50B) ===
./projeto/api/access.log
./projeto/worker/error.log
```
