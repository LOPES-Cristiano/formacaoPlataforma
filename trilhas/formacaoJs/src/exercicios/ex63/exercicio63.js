// Exercício 63 — Buscando e Validando com .find(), .includes(), .some() e .every()

const permissoes = ["LER", "CRIAR", "EXPORTAR"];

const usuarios = [
  { id: 101, nome: "Clara", mfaAtivo: true, bloqueado: false },
  { id: 102, nome: "Diego", mfaAtivo: true, bloqueado: true },
  { id: 103, nome: "Eva", mfaAtivo: true, bloqueado: false },
];

// TODO 1: Verifique permissões "EXPORTAR" e "EXCLUIR" com .includes()


// TODO 2: Busque os usuários de id 102 e 999 com .find() tratando ausência com ?. e ??


// TODO 3: Valide se há algum bloqueado (.some) e se todos têm MFA ativo (.every)
