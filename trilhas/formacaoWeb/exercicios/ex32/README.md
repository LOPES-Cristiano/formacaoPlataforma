# Exercício 32 — Notificações Toast

## 🎯 Objetivo
Criar um sistema empilhável de notificações temporárias (sucesso, erro, aviso) com fechamento automático e manual.

## 📝 O que fazer
- Implemente `mostrarToast(mensagem, tipo = "info", duracao = 3000)` criando dinamicamente o elemento no `#toast-container`.
- Remova o toast automaticamente após `duracao` ms e permita fechá-lo clicando no botão `×`.
- Adicione botões de demonstração para disparar toasts de Sucesso, Aviso e Erro simultaneamente.

## ✅ Resultado esperado
Notificações flutuantes empilhadas no canto da tela com saída automática.
