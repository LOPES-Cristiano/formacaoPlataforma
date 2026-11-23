# Exercício 04 — Copiar, Mover e Remover: cp, mv e rm

## 🎯 Objetivo
Organizar arquivos fazendo backup, renomeando e removendo arquivos temporários.

## 📖 Conceito (Aprenda antes de codar)
- `cp origem destino` copia arquivos (`-r` para pastas).
- `mv origem destino` move ou renomeia arquivos/pastas.
- `rm arquivo` remove permanentemente (no Linux não existe "Lixeira" no terminal!).

## 📝 O que fazer
Abra o arquivo `exercicio04.sh` e complete os `# TODO:`:
1. Crie a pasta `backup` com `mkdir -p backup`.
2. Copie `config.yml` para dentro de `backup/` usando `cp`.
3. Renomeie `rascunho.txt` para `notas.txt` usando `mv`.
4. Remova o arquivo temporário `temp.log` usando `rm`.
5. Liste a pasta atual com `ls` e depois o conteúdo de `backup` com `ls backup`.

## 💡 Dica
Confira o resultado final listando tanto o diretório atual quanto `backup`.

## ✅ Resultado esperado
```text
backup
config.yml
notas.txt
config.yml
```
