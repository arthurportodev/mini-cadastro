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
| 003_inserir_usuarios.sql | Inserir cinco usuários fictícios. |
| 004_consultar_usuarios.sql | Consultar, contar e filtrar registros. |

Executar os scripts na ordem numérica, utilizando
o Query Tool do pgAdmin conectado ao banco mini_cadastro.

O primeiro script pode ser executado novamente por
utilizar IF NOT EXISTS.

O segundo script deve ser executado quando a tabela
ainda não existir.

O terceiro script deve ser executado uma única vez
sobre a tabela vazia. A repetição dos e-mails viola
a restrição UNIQUE.

O quarto script contém consultas que podem ser
executadas novamente sem modificar os registros.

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

Após os experimentos da Issue #9, o registro de teste
foi removido, preservando a estrutura da tabela.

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

## 9. Inserção de registros — Issue #10

O script 003_inserir_usuarios.sql contém cinco
instruções INSERT INTO destinadas ao cadastro
de usuários fictícios.

| Nome | E-mail |
| --- | --- |
| João Silva | joao@example.com |
| Maria Souza | maria@example.com |
| Pedro Santos | pedro@example.com |
| Ana Oliveira | ana@example.com |
| Lucas Almeida | lucas@example.com |

Os identificadores são gerados automaticamente
pelo PostgreSQL através da configuração IDENTITY.

Os valores da coluna senha_hash são fictícios
e não representam senhas reais ou hashes válidos.

O script de inserção deve ser executado apenas uma
vez sobre a tabela vazia, pois a repetição dos
e-mails viola a restrição UNIQUE.

## 10. Consulta de registros

O script 004_consultar_usuarios.sql contém
as consultas desenvolvidas durante a Issue #10.

| Instrução | Responsabilidade |
| --- | --- |
| SELECT * | Consultar todas as colunas. |
| SELECT nome | Consultar somente os nomes. |
| SELECT nome, email | Consultar nomes e e-mails. |
| COUNT(*) | Contar os registros existentes. |
| AS | Definir um nome alternativo para o resultado. |
| WHERE | Filtrar os registros por uma condição. |

As consultas foram executadas manualmente
no Query Tool do pgAdmin 4.

Foi confirmada a existência dos cinco usuários
e a possibilidade de recuperar informações
específicas através de filtros.

## 11. Validação da integridade dos dados

Foi realizada uma tentativa de inserir um novo
usuário utilizando um e-mail já cadastrado.

```sql
INSERT INTO laboratorio_sql.usuarios (
    nome, email, senha_hash
)
VALUES (
    'Usuario Duplicado',
    'maria@example.com',
    'hash_ficticio_006'
);
```

Resultado: inserção recusada pelo PostgreSQL.

SQLSTATE: 23505 (unique_violation).

Após a tentativa, a quantidade de registros
foi consultada novamente.

```sql
SELECT COUNT(*) AS total_usuarios
FROM laboratorio_sql.usuarios;
```

Resultado: cinco usuários armazenados.

A restrição UNIQUE impediu a duplicação do e-mail,
preservando a integridade dos dados.

## 12. Validação da persistência

O serviço PostgreSQL foi reiniciado através
do Docker Compose.

Na raiz do projeto:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env restart postgres
```

Após o reinício, foi estabelecida uma nova
conexão utilizando o pgAdmin.

A seguinte consulta foi executada:

```sql
SELECT id, nome, email
FROM laboratorio_sql.usuarios;
```

Resultado: os cinco registros permaneceram
armazenados no banco de dados.

Esse experimento complementa o teste de remoção
e recriação do container realizado na Issue #8.

## 13. Responsabilidades do banco e da aplicação

Nesta Milestone, as operações foram executadas
manualmente utilizando SQL.

O PostgreSQL é responsável por:

- Gerenciar conexões.
- Executar instruções SQL.
- Gerar identificadores.
- Aplicar restrições de integridade.
- Armazenar e recuperar registros.
- Gerenciar os dados persistentes.

A aplicação JavaScript ainda não possui
integração com o banco de dados.

Atualmente, o formulário realiza a captura,
normalização e validação das informações
no front-end.

Nas próximas Milestones, serão implementadas
as responsabilidades do back-end:

- Receber requisições HTTP.
- Validar os dados recebidos.
- Normalizar as informações.
- Gerar hashes seguros de senhas.
- Conectar ao PostgreSQL.
- Executar operações de persistência.
- Tratar erros do banco de dados.
- Retornar respostas HTTP apropriadas.

## 14. Isolamento dos exercícios

O schema laboratorio_sql é destinado
exclusivamente ao aprendizado de SQL.

As tabelas criadas manualmente não devem fazer parte
das futuras migrations do Prisma.

O schema public será reservado para a estrutura
gerenciada pela aplicação, conforme sua futura
configuração de migrations.

Os cinco registros fictícios serão preservados
no schema de aprendizado para consultas futuras.

Para instruções de conexão, configuração do Docker
e persistência, consultar o [README da infraestrutura](../README.md).

## 15. Validações finais

- [x] Schema de aprendizado criado.
- [x] Tabela de usuários criada.
- [x] Tipos de dados definidos.
- [x] Chave primária configurada.
- [x] Geração automática de IDs validada.
- [x] Restrição NOT NULL validada.
- [x] Restrição UNIQUE validada.
- [x] Cinco registros fictícios inseridos.
- [x] Consultas SQL executadas.
- [x] Consulta com filtro WHERE executada.
- [x] Contagem de registros validada.
- [x] Tentativa de duplicidade rejeitada.
- [x] Persistência após reinício validada.
- [x] Scripts SQL organizados.
- [x] Documentação atualizada.

## 16. Próximas etapas

- Criação do endpoint de cadastro.
- Comunicação utilizando HTTP e JSON.
- Validação de dados no back-end.
- Tratamento de respostas HTTP.
- Configuração do Prisma ORM.
- Integração com PostgreSQL.
- Persistência de dados através da aplicação.
- Testes unitários e de integração.

---

Projeto Mini Cadastro

Milestone 3 — PostgreSQL e Docker

Issues #9, #10 e #11
