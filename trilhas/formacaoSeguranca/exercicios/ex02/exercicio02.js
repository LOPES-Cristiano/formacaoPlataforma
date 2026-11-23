// Exercício 02 — Mascaramento de PII (LGPD)
function mascararCpf(cpf) {
  // TODO: Retorne "***.***.***-" + os 2 últimos dígitos do CPF
  return cpf;
}

function mascararEmail(email) {
  // TODO: Retorne a primeira letra + "***@" + domínio
  return email;
}

console.log("CPF:", mascararCpf("123.456.789-00"));
console.log("Email:", mascararEmail("maria@empresa.com"));
