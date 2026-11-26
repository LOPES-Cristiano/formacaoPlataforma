# Exercício 27 — Pegadinha #5 (Caça-Bug) — Curto-Circuito e o `||` Sobrescrevendo `0` ou `""`

## 🎯 Objetivo
Compreender que `&&` e `||` retornam o valor original do operando (não um booleano) e corrigir o bug clássico em que `||` apaga valores válidos como `0` e `""`.

## 📖 Conceito (Aprenda antes de codar)
Uma revelação surpreendente sobre JavaScript: os operadores `||` e `&&` **não retornam `true` ou `false`** — eles retornam **o próprio valor original** do operando onde a avaliação parou por **curto-circuito (*short-circuit*)**!
- Em `a || b`: se `a` for *Truthy*, devolve `a` imediatamente sem nem olhar para `b`; se `a` for *Falsy*, devolve `b`.
- Em `a && b`: se `a` for *Falsy*, devolve `a` na hora; se `a` for *Truthy*, devolve `b`.

Durante muitos anos (antes de 2020), programadores usavam `const volume = config.volume || 75` para definir valores padrão. **Qual é a armadilha mortal disso?** Quando a pessoa usuária coloca o som no **mudo (`0`)** ou apaga a biografia deixando **string vazia (`""`)**, tanto `0` quanto `""` são **Falsy**! O operador `||` acha que o campo está ausente, joga o `0` no lixo e estoura o áudio no volume `75`!

```javascript
// Cenário análogo: desconto de 0% sendo sobrescrito por acidente com ||
const descontoDefinido = 0;
const descontoComBug = descontoDefinido || 10; // 10! (Ignorou o zero válido!)
const descontoCorreto = descontoDefinido !== undefined ? descontoDefinido : 10; // 0!
console.log({ descontoComBug, descontoCorreto });
```

## 📝 O que fazer
1. Observe o bug em `exercicio27.js`: o usuário configurou `volumeAudio: 0` (mudo) e `bioPerfil: ""` (vazia), mas o operador `||` descartou ambos por serem *Falsy*!
2. Corrija as três atribuições (`volumeAplicado`, `bioExibida` e `temaAplicado`) verificando apenas ausência real (`!== undefined` e `!== null` — ou usando o operador `??` que aprofundaremos no próximo exercício).
3. Confirme que `0` permanece `0`, `""` permanece `""` (exibido entre aspas) e apenas `tema: undefined` recebe o padrão `"escuro"`.

## 💡 Dica
O curto-circuito com `||` só é seguro para *fallback* quando `0`, `false` e `""` **jamais** forem entradas válidas (por exemplo, quando uma string vazia realmente deve virar `"Anônimo"`). Para números, contadores e flags booleanas, `||` é quase sempre um bug latente!

## ✅ Resultado esperado
```text
Volume aplicado: 0
Bio exibida: ""
Tema aplicado: escuro
```
