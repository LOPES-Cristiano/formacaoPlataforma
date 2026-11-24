-- Exercício 45: Constraints no PostgreSQL (UNIQUE, NOT NULL e CHECK)

-- TODO 1: Crie a tabela usuarios_app com id (SERIAL PRIMARY KEY), email (TEXT UNIQUE NOT NULL),
--         perfil (TEXT NOT NULL CHECK (perfil IN ('ADMIN', 'USER'))) e metadados (JSONB)
-- TODO 2: Insira (1, 'admin@empresa.com', 'ADMIN', '{"mfa": true}')
-- TODO 3: Consulte todos os registros de usuarios_app
