# Exercício 47 — Polimorfismo Dinâmico e *Duck Typing* em JavaScript

## 🎯 Objetivo
Explorar o polimorfismo estrutural (*Duck Typing*) característico de linguagens dinâmicas, validando contratos de capacidade com `typeof obj?.metodo === "function"`.

## 📖 Conceito (Aprenda antes de codar)
Em linguagens estáticas nominais (como Java ou C#), dois objetos só podem atuar polimorficamente juntos se herdarem da mesma superclasse ou declararem `implements Notificavel`. No JavaScript, como a resolução de métodos ocorre em tempo de execução, temos também o **Polimorfismo Dinâmico por *Duck Typing***!

O nome vem do ditado famoso da computação: *"Se anda como um pato e grasna como um pato, então para mim é um pato!"*. Para uma função `dispararAlertas(canais, msg)`, **não importa** se o canal veio de `class Email`, de `class WebhookSlack` (sem nenhum `extends` em comum!) ou até de um simples objeto literal de teste (*mock*): basta que ele possua um método chamável **`.enviar(msg)`**!

Claro que dinamismo exige responsabilidade: se alguém passar `null` ou um objeto `{ quebrado: true }` sem o método `.enviar`, chamar `canal.enviar(msg)` às cegas quebraria com `TypeError`. Por isso validamos a **capacidade (protocolo)** na fronteira usando `typeof canal?.enviar === "function"`!

```javascript
// Cenário análogo: exportando dados para destinos independentes via Duck Typing
const exportadorConsole = { exportar: (dados) => `Tela: ${dados}` };
class ExportadorCsv {
  exportar(dados) {
    return `CSV: ${dados}`;
  }
}
function rodarExportacao(destino, payload) {
  if (typeof destino?.exportar !== "function") return "Destino incompatível";
  return destino.exportar(payload);
}
```

## 📝 O que fazer
1. Crie duas classes **totalmente independentes** (sem `extends`!): `NotificadorEmail` com `constructor(destinatario)` e método `enviar(mensagem)` retornando `` `[EMAIL -> ${this.destinatario}] ${mensagem}` ``, e `NotificadorSlack` com `constructor(canal)` e método `enviar(mensagem)` retornando `` `[SLACK ${this.canal}] ${mensagem}` ``.
2. Crie também um objeto literal simples `auditorMemoria = { enviar(mensagem) { return `[MEMORIA] ${mensagem}`; } }` (um *mock* sem classe!) e um objeto incompatível `objetoInvalido = { ativo: true }`.
3. Implemente `function dispararAlertaCritico(listaCanais, mensagem)` que percorre `listaCanais`: se `typeof canal?.enviar === "function"`, imprime o retorno de `canal.enviar(mensagem)`; caso contrário, imprime `"[AVISO] Objeto ignorado: contrato enviar() ausente"`.

## 💡 Dica
Esse padrão de *Duck Typing* é o motivo pelo qual criar *Mocks* e *Stubs* em testes unitários no JavaScript é tão simples: você pode passar `{ enviar: (msg) => ... }` para testar sua regra de negócio sem instanciar servidores reais de e-mail ou Slack!

## ✅ Resultado esperado
```text
[EMAIL -> sre@plataforma.dev] Banco primário em failover
[SLACK #incidentes] Banco primário em failover
[MEMORIA] Banco primário em failover
[AVISO] Objeto ignorado: contrato enviar() ausente
```
