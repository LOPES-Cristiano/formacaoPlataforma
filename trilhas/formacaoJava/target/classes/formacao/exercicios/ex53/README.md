# Exercício 53 — Optional e Ausência de Valor

## 🎯 Objetivo
Evitar `NullPointerException` utilizando `Optional`, `map`, `orElse` e `orElseThrow`.

## 📝 O que fazer
Abra o arquivo `Exercicio53.java` e complete os `// TODO:`:
- Implemente um método `Optional<String> buscarEmailPorUsuario(Map<String, String> base, String usuario)`.
- Converta o e-mail encontrado para letras minúsculas usando `Optional.map()`.
- Exiba um valor padrão (`"nao-cadastrado@exemplo.com"`) usando `orElse()` quando o usuário não existir e teste `ifPresentOrElse()`.

## ✅ Resultado esperado
```text
ana -> ana@empresa.com
pedro -> nao-cadastrado@exemplo.com
Usuário 'carlos' encontrado: carlos@empresa.com
```
