# Exercício 03 — Navegação e Criação: mkdir -p, cd e touch

## 🎯 Objetivo
Criar árvores de diretórios, navegar entre pastas e criar arquivos vazios pelo terminal.

## 📖 Conceito (Aprenda antes de codar)
- `mkdir -p a/b/c` cria pastas aninhadas de uma vez (sem erro se já existirem).
- `cd pasta` entra em um diretório (`cd ..` sobe um nível).
- `touch arquivo.txt` cria um arquivo vazio.

## 📝 O que fazer
Abra o arquivo `exercicio03.sh` e complete os `# TODO:`:
1. Crie a estrutura de diretórios `projeto/src/utils` usando `mkdir -p`.
2. Entre na pasta `projeto/src/utils` com `cd`.
3. Crie os arquivos `auth.sh` e `logger.sh` usando `touch`.
4. Imprima o diretório atual com `pwd` e liste os arquivos criados com `ls`.

## 💡 Dica
Você pode passar vários nomes para `touch`, como `touch a.sh b.sh`.

## ✅ Resultado esperado
```text
/home/dev/projeto/src/utils
auth.sh
logger.sh
```
