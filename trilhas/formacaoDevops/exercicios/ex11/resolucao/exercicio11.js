function checarReadiness(deps) {
  const tudoOk = Object.values(deps).every(Boolean);
  return tudoOk
    ? { status: 200, estado: "READY" }
    : { status: 503, estado: "NOT_READY" };
}

const r1 = checarReadiness({ postgres: true, redis: true });
const r2 = checarReadiness({ postgres: true, redis: false });
console.log("Cenario 1:", r1.status, r1.estado);
console.log("Cenario 2:", r2.status, r2.estado);
