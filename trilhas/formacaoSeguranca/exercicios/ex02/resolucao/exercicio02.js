function mascararCpf(cpf) {
  return "***.***.***-" + cpf.slice(-2);
}

function mascararEmail(email) {
  const [user, dominio] = email.split("@");
  return user[0] + "***@" + dominio;
}

console.log("CPF:", mascararCpf("123.456.789-00"));
console.log("Email:", mascararEmail("maria@empresa.com"));
