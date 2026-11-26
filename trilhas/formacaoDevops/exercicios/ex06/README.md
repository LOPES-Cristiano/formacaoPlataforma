# Exercício 06 — Máquina Virtual vs Container: Simulando Imagem Imutável e Camadas Antes do Dockerfile

## 🎯 Objetivo
Compreender na prática por que **Containers** são muito mais leves que **Máquinas Virtuais (VMs)** e como funcionam as **camadas imutáveis da Imagem** versus a **camada efêmera do Container**.

## 📖 Conceito (Aprenda antes de codar)
Antes de escrever comandos de `Dockerfile`, entenda o modelo mental por trás dos containers:
1. **VM vs Container**: uma Máquina Virtual carrega um Sistema Operacional Guest completo (GBs de disco/RAM). Um **Container** compartilha o Kernel do Host e empilha apenas camadas enxutas (`alpine` + `node` + `app`).
2. **Imagem Imutável vs Container Efêmero**: a **Imagem** é um molde somente-leitura. Quando um container sobe, ele ganha uma **camada temporária de escrita** (`camadaTemporaria`) no topo. Se o container reiniciar ou for recriado num deploy, tudo na camada temporária desaparece, mas as camadas da imagem permanecem intactas!

## 📝 O que fazer
Abra o arquivo `exercicio06.js` e complete os `// TODO:`:
1. Complete `calcularTamanhoTotalMb(camadas)` somando o campo `mb` de cada item do array `camadas`.
2. Complete `iniciarContainer(imagem)` retornando um novo objeto `{ camadasImagem: [...imagem], camadaTemporaria: [] }`.
3. Complete `reiniciarContainer(container)` retornando um novo container limpo preservando `container.camadasImagem` e zerando `camadaTemporaria: []`.

## 💡 Dica
Use `.reduce((acc, item) => acc + item.mb, 0)` para somar o tamanho das camadas.

## ✅ Resultado esperado
```text
VM tradicional: 2450 MB | Container enxuto: 95 MB
Antes do restart -> imagem=3 camadas | temp=2 arquivos
Apos restart -> imagem=3 camadas | temp=0 arquivos
```
