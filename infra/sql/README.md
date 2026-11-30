
# Laboratório SQL — Mini Cadastro

## 1. Objetivo

Compreender a organização de um banco de dados relacional,
a criação de schemas e tabelas, os tipos de dados e as
restrições de integridade utilizando PostgreSQL.

## 2. Ambiente

- Banco de dados: mini_cadastro
- Schema de aprendizado: laboratorio_sql
- Tabela: usuarios
- PostgreSQL 17
- Cliente: pgAdmin 4

O schema laboratorio_sql é destinado aos exercícios
manuais de SQL, mantendo essas estruturas separadas
das futuras migrations do Prisma.

## 3. Scripts SQL

| Arquivo | Responsabilidade |
| --- | --- |
| 001_criar_schema.sql | Criar o schema de aprendizado. |
| 002_criar_tabela_usuarios.sql | Criar a tabela de usuários. |

Executar os scripts na ordem numérica, utilizando
o Query Tool do pgAdmin conectado ao banco mini_cadastro.

O primeiro script pode ser executado novamente por
utilizar IF NOT EXISTS.

O segundo script deve ser executado quando a tabela
ainda não existir.

## 4. Modelagem da tabela

Tabela: laboratorio_sql.usuarios

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| id | INTEGER | PRIMARY KEY, IDENTITY |
| nome | TEXT | NOT NULL |
| email | TEXT | NOT NULL, UNIQUE |
| senha_hash | TEXT | NOT NULL |

## 5. Decisões técnicas

- Utilizar IDENTITY para geração automática dos IDs.
- Utilizar PRIMARY KEY para identificar os registros.
- Utilizar NOT NULL para impedir valores nulos.
- Utilizar UNIQUE para impedir e-mails iguais.
- Utilizar TEXT para armazenar dados textuais.
- Reservar a coluna senha_hash para armazenar hashes
  de senhas, nunca senhas originais.

A geração segura de hashes será implementada
posteriormente no back-end.

## 6. Validações realizadas

### Teste 01 — Inserção válida

Objetivo: verificar se o banco aceita um registro válido.

Resultado: INSERT 0 1.

O registro foi inserido e recebeu automaticamente
o identificador 1.

Status: aprovado.

### Teste 02 — E-mail duplicado

Objetivo: verificar a restrição UNIQUE.

Resultado: o PostgreSQL recusou a inserção.

SQLSTATE: 23505 (unique_violation).

Status: aprovado.

### Teste 03 — Nome nulo

Objetivo: verificar a restrição NOT NULL.

Resultado: o PostgreSQL recusou a inserção.

SQLSTATE: 23502 (not_null_violation).

Status: aprovado.

### Teste 04 — Integridade dos dados

Objetivo: verificar os registros após as tentativas
de inserção.

Resultado: somente o registro válido permaneceu
armazenado.

Status: aprovado.

## 7. Aprendizados

- Organização de bancos de dados relacionais.
- Schemas, tabelas, colunas e registros.
- Tipos de dados no PostgreSQL.
- Linguagem de definição de dados (DDL).
- CREATE SCHEMA e CREATE TABLE.
- Restrições de integridade.
- PRIMARY KEY, NOT NULL e UNIQUE.
- Geração automática de identificadores.
- Consultas ao information_schema.
- Validação manual das regras do banco.
- Interpretação dos códigos de erro SQLSTATE.
- Diferença entre DELETE e DROP TABLE.

## 8. Observações

A sequência de geração dos IDs pode avançar mesmo
quando uma inserção falha.

Os identificadores não representam a quantidade
de registros existentes.

NOT NULL não impede textos vazios.

UNIQUE não substitui a normalização dos e-mails.

Os valores utilizados na coluna senha_hash durante
os experimentos são fictícios.

## 9. Próximas etapas

- Inserir registros manualmente utilizando INSERT.
- Consultar registros utilizando SELECT.
- Selecionar colunas específicas.
- Filtrar registros utilizando WHERE.
- Ordenar resultados utilizando ORDER BY.
- Aprofundar a manipulação de dados com SQL.

---

Projeto Mini Cadastro
Milestone 3 — PostgreSQL e Docker
Issue #9 — Criar uma tabela de usuários com SQL
