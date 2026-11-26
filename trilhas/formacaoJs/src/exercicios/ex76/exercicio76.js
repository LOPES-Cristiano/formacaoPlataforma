"use strict";
// Exercício 76 — Imutabilidade Defensiva com Object.freeze

const configRasa = Object.freeze({
  env: "prod",
  seguranca: { mfa: true },
});

function congelarProfundo(obj) {
  // TODO 1: Congele recursivamente todos os objetos internos e retorne Object.freeze(obj)
}

const configSegura = congelarProfundo({
  env: "prod",
  seguranca: { mfa: true },
});

// TODO 2: Imprima o diagnóstico de configRasa, configSegura e capture a mutação ilegal em try/catch
