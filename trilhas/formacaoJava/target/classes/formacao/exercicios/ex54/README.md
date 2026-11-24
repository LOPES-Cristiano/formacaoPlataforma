# Exercício 54 — Agrupamento com Map<String, List<...>>

## 🎯 Objetivo
Agrupar objetos por categoria usando `Collectors.groupingBy` e percorrer o mapa resultante.

## 📝 O que fazer
Abra o arquivo `Exercicio54.java` e complete os `// TODO:`:
- Defina um `record Funcionario(String nome, String departamento, double salario)`.
- Agrupe os funcionários em um `Map<String, List<Funcionario>>` por departamento.
- Imprima cada departamento seguido dos nomes dos integrantes e da média salarial do setor.

## ✅ Resultado esperado
```text
Departamento: Engenharia -> [Ana, Bruno] | Média: R$ 8500.00
Departamento: Produto -> [Carla] | Média: R$ 7200.00
Departamento: Design -> [Diego, Elena] | Média: R$ 6500.00
```
