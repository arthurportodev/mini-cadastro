
-- Projeto Mini Cadastro
-- Milestone 3 - PostgreSQL e Docker
-- Issue #10 - Consultar usuarios

-- Consultar todos os registros e colunas
SELECT *
FROM laboratorio_sql.usuarios;

-- Consultar somente os nomes
SELECT nome
FROM laboratorio_sql.usuarios;

-- Consultar nomes e emails
SELECT nome, email
FROM laboratorio_sql.usuarios;

-- Contar os usuarios cadastrados
SELECT COUNT(*) AS total_usuarios
FROM laboratorio_sql.usuarios;

-- Consultar um usuario especifico
SELECT id, nome, email
FROM laboratorio_sql.usuarios
WHERE email = 'maria@example.com';
