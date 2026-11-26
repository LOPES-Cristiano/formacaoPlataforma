# Exercício 18 — Autorização RBAC (`ADMIN`, `GERENTE`, `CLIENTE`) e Prevenção Contra IDOR

## 🎯 Objetivo
Implementar controle de acesso baseado em papéis (RBAC) combinado com verificação de propriedade do recurso para bloquear ataques de IDOR (*Insecure Direct Object Reference*).

## 📖 Conceito (Aprenda antes de codar)
Autenticação (`401 Unauthorized`) responde *"Quem é você?"*; **Autorização (`403 Forbidden`)** responde *"Você tem permissão para fazer isso neste recurso?"*.

No **Spring Security** com `@EnableMethodSecurity`, protegemos métodos com `@PreAuthorize`, combinando **RBAC** (*Role-Based Access Control*) e posse do objeto:

```java
@PreAuthorize("hasAnyRole('ADMIN', 'GERENTE') or #pedido.clienteId == authentication.principal.id")
public PedidoResponse visualizarPedido(Pedido pedido) { ... }
```

A vulnerabilidade **#1 do OWASP API Security Top 10** chama-se **BOLA / IDOR (*Insecure Direct Object Reference*)**: a API verifica se o usuário está logado como `CLIENTE`, mas **esquece de checar se o pedido `#502` pertence a ele**! Aí o Cliente `#10` simplesmente troca a URL no navegador de `/pedidos/501` para `/pedidos/502` e lê o endereço, CPF e compras de outro cliente!

## 📝 O que fazer
1. Em `AutorizadorService.visualizarPedido(UsuarioAutenticado user, Pedido nota)`: se `user == null`, retorne `"401 UNAUTHORIZED | Login obrigatorio"`. Se `user.role()` for `Role.ADMIN` ou `Role.GERENTE`, ou se for `Role.CLIENTE` **e** `nota.clienteDonoId().equals(user.id())`, retorne `"200 OK | Pedido #" + nota.id() + " liberado para " + user.nome()`; caso contrário, retorne `"403 FORBIDDEN | IDOR bloqueado: pedido pertence a outro cliente"`.
2. Em `AutorizadorService.aprovarEstorno(UsuarioAutenticado user, BigDecimal valor)`: se `user == null`, retorne `"401 UNAUTHORIZED | Login obrigatorio"`. `CLIENTE` nunca pode aprovar estorno (`"403 FORBIDDEN | Perfil CLIENTE sem permissao de estorno"`).
3. Para `GERENTE`, permita apenas se `valor.compareTo(new BigDecimal("1000.00")) <= 0` (`"200 OK | Estorno de R$ " + valor + " aprovado por " + user.role()`); acima de `1000.00`, retorne `"403 FORBIDDEN | GERENTE limitado a estornos ate R$ 1000.00"`. Para `ADMIN`, aprove qualquer valor!

## 💡 Dica
Nunca confie no `clienteId` enviado pelo frontend no JSON ou query param para buscar dados sensíveis — extraia sempre o ID do usuário autenticado a partir do `SecurityContextHolder` / `Authentication` validado pelo token JWT! **Erro clássico de produção em Spring Boot:** retornar `401` quando o usuário já está autenticado mas não tem papel suficiente — o correto segundo a especificação HTTP é `403 Forbidden`.

## ✅ Resultado esperado
```text
Cliente dono     -> 200 OK | Pedido #501 liberado para Ana
Ataque IDOR      -> 403 FORBIDDEN | IDOR bloqueado: pedido pertence a outro cliente
Gerente leitura  -> 200 OK | Pedido #502 liberado para Marcos
Estorno Gerente  -> 403 FORBIDDEN | GERENTE limitado a estornos ate R$ 1000.00
Estorno Admin    -> 200 OK | Estorno de R$ 2500.00 aprovado por ADMIN
```
