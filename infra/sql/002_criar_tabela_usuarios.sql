-- Projeto Mini Cadastro
-- Milestone 3 - PostgreSQL e Docker
-- Issue #9 - Criar tabela de usuarios com SQL

CREATE TABLE laboratorio_sql.usuarios (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha_hash TEXT NOT NULL
);