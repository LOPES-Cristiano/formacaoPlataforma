# Exercício 73 — Tratamento de Exceções com `try / catch / finally`

## 🎯 Objetivo
Lançar erros explícitos com `throw new Error(...)` em regras inválidas e capturar falhas com `try / catch / finally` garantindo a liberação de recursos.

## 📖 Conceito (Aprenda antes de codar)
Quando uma função recebe dados inválidos ou encontra um estado impossível de prosseguir, retornar `null` ou `-1` esconde a causa do problema. Em JavaScript, sinalizamos falhas interrompendo o fluxo com `throw new Error("mensagem descritiva")`. Se ninguém capturar essa exceção, o processo do Node.js é abortado imediatamente.

Para tratar falhas de forma controlada, envolvemos a chamada arriscada em um bloco `try { ... } catch (erro) { ... } finally { ... }`:
- **`try`**: executa o caminho feliz até o fim (ou salta imediatamente para o `catch` na linha em que um `throw` ocorrer).
- **`catch (erro)`**: recebe o objeto de erro lançado (com `erro.message`), permitindo registrar logs ou devolver uma resposta amigável.
- **`finally`**: executa **sempre**, tanto quando o `try` tem sucesso quanto quando cai no `catch` — ideal para fechar conexões, destravar *locks* ou contabilizar auditoria.

```js
try {
  if (valor <= 0) throw new Error("Valor invalido");
  console.log("Processado:", valor);
} catch (erro) {
  console.log("Falha:", erro.message);
} finally {
  console.log("Recurso liberado");
}
```

## 📝 O que fazer
1. Implemente `sacar(saldoAtual, valor)`: se `typeof valor !== "number" || Number.isNaN(valor) || valor <= 0`, lance `throw new Error("Valor de saque invalido")`; se `valor > saldoAtual`, lance `throw new Error("Saldo insuficiente")`; caso contrário, retorne `saldoAtual - valor`.
2. Implemente `processarSaque(rotulo, saldoAtual, valor)` usando `try / catch (erro) / finally`: no `try`, chame `sacar`, imprima `[<rotulo>] Sucesso -> Novo saldo: R$ <novoSaldo.toFixed(2)>` e retorne o novo saldo; no `catch`, imprima `[<rotulo>] Erro -> <erro.message>` e retorne `saldoAtual` inalterado; no `finally`, incremente `sessoesEncerradas`.
3. Execute sequencialmente `OP1` (saque de `150` a partir de `500`), `OP2` (saque de `600` com o saldo resultante) e `OP3` (saque de `-20`), atualizando `saldoConta` a cada chamada.
4. Ao final, imprima `Saldo final: R$ 350.00 | Sessoes encerradas no finally: 3`.

## 💡 Dica
Sempre lance instâncias de `Error` (`throw new Error("...")`) em vez de strings cruas (`throw "erro"`)! Objetos `Error` carregam a propriedade `.message` padronizada e a pilha de chamadas (`.stack`) essencial para depuração.

## ✅ Resultado esperado
```text
[OP1] Sucesso -> Novo saldo: R$ 350.00
[OP2] Erro -> Saldo insuficiente
[OP3] Erro -> Valor de saque invalido
Saldo final: R$ 350.00 | Sessoes encerradas no finally: 3
```
