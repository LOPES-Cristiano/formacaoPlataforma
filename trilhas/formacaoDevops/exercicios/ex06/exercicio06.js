// Exercício 06 — Máquina Virtual vs Container: Simulando Imagem Imutável e Camadas Antes do Dockerfile
function calcularTamanhoTotalMb(camadas) {
  // TODO: Some a propriedade mb de todas as camadas
  return 0;
}

function iniciarContainer(imagem) {
  // TODO: Retorne { camadasImagem: [...imagem], camadaTemporaria: [] }
  return { camadasImagem: [], camadaTemporaria: [] };
}

function reiniciarContainer(container) {
  // TODO: Descarte os arquivos temporários retornando um novo container limpo a partir de container.camadasImagem
  return container;
}

const camadasVm = [
  { nome: "guest-os-kernel-e-libs", mb: 2200 },
  { nome: "runtime-node", mb: 180 },
  { nome: "codigo-app", mb: 70 },
];

const imagemContainer = [
  { nome: "alpine-rootfs", mb: 8 },
  { nome: "node-22-slim", mb: 75 },
  { nome: "codigo-app", mb: 12 },
];

console.log(
  `VM tradicional: ${calcularTamanhoTotalMb(camadasVm)} MB | Container enxuto: ${calcularTamanhoTotalMb(imagemContainer)} MB`
);

let meuContainer = iniciarContainer(imagemContainer);
meuContainer.camadaTemporaria.push("/tmp/cache-01.json", "/tmp/upload.png");
console.log(
  `Antes do restart -> imagem=${meuContainer.camadasImagem.length} camadas | temp=${meuContainer.camadaTemporaria.length} arquivos`
);

meuContainer = reiniciarContainer(meuContainer);
console.log(
  `Apos restart -> imagem=${meuContainer.camadasImagem.length} camadas | temp=${meuContainer.camadaTemporaria.length} arquivos`
);
