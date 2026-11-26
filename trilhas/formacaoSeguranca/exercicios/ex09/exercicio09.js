// Exercício 09 — Prevenindo Excessive Data Exposure com DTO
const usuarioDoBanco = {
  id: 42,
  nome: "Carla",
  email: "carla@dev.com",
  passwordHash: "$2b$10$9f8d7s6a5f4d3s2a1",
  resetToken: "tok_991122",
  isAdmin: true,
};

function toPublicUserDto(user) {
  // TODO: Retorne APENAS { id, nome, email } sem vazar campos sensíveis
  return user;
}

console.log(JSON.stringify(toPublicUserDto(usuarioDoBanco)));
