const usuarioDoBanco = {
  id: 42,
  nome: "Carla",
  email: "carla@dev.com",
  passwordHash: "$2b$10$9f8d7s6a5f4d3s2a1",
  resetToken: "tok_991122",
  isAdmin: true,
};

function toPublicUserDto(user) {
  const { id, nome, email } = user;
  return { id, nome, email };
}

console.log(JSON.stringify(toPublicUserDto(usuarioDoBanco)));
