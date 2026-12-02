# Infraestrutura — Mini Cadastro

## 1. Objetivo

Esta pasta contém as configurações necessárias para executar
o banco de dados PostgreSQL do projeto Mini Cadastro utilizando
Docker e Docker Compose.

O objetivo é disponibilizar um ambiente de banco de dados
isolado, reproduzível e com armazenamento persistente.

Esta infraestrutura será utilizada posteriormente pela API,
pelo Prisma ORM e pelos testes automatizados do projeto.

## 2. Tecnologias utilizadas

- Docker Desktop
- Docker Engine
- Docker CLI
- Docker Compose
- PostgreSQL 17 (Alpine)
- SQL
- psql
- pgAdmin 4
- Windows PowerShell

## 3. Estrutura dos arquivos

    infra/
    ├── compose.yaml
    ├── .env
    ├── .env.example
    ├── README.md
    └── sql/
        ├── 001_criar_schema.sql
        ├── 002_criar_tabela_usuarios.sql
        ├── 003_inserir_usuarios.sql
        ├── 004_consultar_usuarios.sql
        └── README.md

| Arquivo | Responsabilidade |
| --- | --- |
| compose.yaml | Define os serviços e recursos da infraestrutura. |
| .env | Armazena as variáveis de ambiente e credenciais locais. |
| .env.example | Documenta as variáveis necessárias para executar o ambiente. |
| README.md | Documenta a configuração e utilização da infraestrutura. |
| sql/ | Contém os scripts e a documentação dos exercícios SQL. |

## 4. Arquitetura da infraestrutura

    Windows
        |
        | 127.0.0.1:5434
        |
        Docker
            |
            Container PostgreSQL
            | Porta interna: 5432
            |
            Banco: mini_cadastro
            |
            Volume: postgres_data

O PostgreSQL é executado dentro de um container Docker.

A porta 5434 do computador é mapeada para a porta 5432
do container.

Os arquivos do banco são armazenados em um volume nomeado,
permitindo preservar os dados mesmo quando o container
é removido e recriado.

## 5. Pré-requisitos

- Docker Desktop instalado e em execução.
- Docker Compose disponível.
- Porta 5434 disponível no computador.
- Terminal PowerShell.
- pgAdmin 4 (opcional, para acesso gráfico ao banco).

Para verificar o ambiente:

```powershell
docker --version
docker compose version
docker version
docker info
```

Para testar a execução de containers:

```powershell
docker run --rm hello-world
```

## 6. Configuração das variáveis de ambiente

Todos os comandos desta documentação devem ser executados
na raiz do repositório mini-cadastro, salvo indicação contrária.

Caso o arquivo infra/.env ainda não exista, execute:

```powershell
Copy-Item infra/.env.example infra/.env
```

Configure o arquivo infra/.env:

```dotenv
POSTGRES_USER=mini_cadastro
POSTGRES_PASSWORD=DEFINA_SUA_SENHA_LOCAL
POSTGRES_DB=mini_cadastro
```

Substitua o valor de exemplo por uma senha exclusiva
para o ambiente local de desenvolvimento.

O arquivo .env não deve ser enviado ao GitHub,
pois contém credenciais de acesso ao banco.

O arquivo .env.example deve ser versionado,
sem informações sensíveis.

Para verificar se o arquivo está sendo ignorado:

```powershell
git check-ignore infra/.env
```

Resultado esperado:

    infra/.env

As variáveis POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB
são utilizadas na primeira inicialização do diretório de dados.

Alterar essas variáveis posteriormente não modifica
automaticamente as credenciais de um banco já inicializado.

## 7. Configuração do Docker Compose

O arquivo compose.yaml define os seguintes recursos:

| Propriedade | Responsabilidade |
| --- | --- |
| name | Identifica o projeto Docker Compose. |
| services | Define os serviços da infraestrutura. |
| image | Define a imagem utilizada pelo container. |
| ports | Configura o mapeamento de portas. |
| environment | Disponibiliza variáveis de ambiente ao serviço. |
| volumes | Configura o armazenamento persistente. |
| healthcheck | Verifica a disponibilidade do serviço. |

### Imagem utilizada

    postgres:17-alpine

### Container

    mini-cadastro-postgres-1

### Rede

    mini-cadastro_default

### Volume

    mini-cadastro_postgres_data

### Diretório de armazenamento

    /var/lib/postgresql/data

### Mapeamento de portas

    127.0.0.1:5434:5432

A porta externa 5434 foi escolhida porque a porta 5432
já estava sendo utilizada por uma instalação anterior
do PostgreSQL no Windows.

O endereço 127.0.0.1 restringe o acesso pela porta
publicada ao ambiente local.

## 8. Validar a configuração

Antes de iniciar a infraestrutura, execute:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env config --quiet
```

Em seguida:

```powershell
$LASTEXITCODE
```

Resultado esperado:

    0

O código zero indica que a validação foi concluída
com sucesso.

Essa validação não substitui os testes de execução,
conexão e persistência do banco.

## 9. Iniciar o PostgreSQL

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env up -d
```

Esse comando cria e inicia os recursos necessários
para executar o PostgreSQL em segundo plano.

## 10. Inspecionar a infraestrutura

### Listar imagens

```powershell
docker images
```

### Listar containers em execução

```powershell
docker ps
```

### Listar todos os containers

```powershell
docker ps -a
```

### Consultar os serviços do projeto

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env ps
```

O status esperado do PostgreSQL é:

    Up (healthy)

### Consultar os logs

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env logs postgres
```

Mensagem esperada:

    database system is ready to accept connections

### Listar o volume do projeto

```powershell
docker volume ls --filter name=mini-cadastro_postgres_data
```

### Inspecionar a montagem do volume

```powershell
docker inspect mini-cadastro-postgres-1 --format '{{json .Mounts}}'
```

O volume deve estar associado ao diretório:

    /var/lib/postgresql/data

## 11. Parâmetros de conexão

### Conexão externa ao container

| Parâmetro | Valor |
| --- | --- |
| Host | 127.0.0.1 |
| Porta | 5434 |
| Usuário | mini_cadastro |
| Senha | Definida no arquivo .env |
| Banco | mini_cadastro |

### Conexão interna ao container

| Parâmetro | Valor |
| --- | --- |
| Host | 127.0.0.1 |
| Porta | 5432 |
| Usuário | mini_cadastro |
| Banco | mini_cadastro |

### String de conexão

Formato que será utilizado futuramente pela aplicação:

    postgresql://mini_cadastro:SENHA@127.0.0.1:5434/mini_cadastro

A senha real não deve ser registrada na documentação
ou diretamente no código-fonte.

Caso contenha caracteres especiais reservados em URLs,
a senha deverá ser codificada adequadamente.

## 12. Conexão utilizando psql

O psql é um cliente de linha de comando que permite
estabelecer conexões e executar instruções SQL.

Para acessar o PostgreSQL dentro do container:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env exec postgres psql -h 127.0.0.1 -p 5432 -U mini_cadastro -d mini_cadastro -W
```

Informe a senha configurada no arquivo .env.

Após estabelecer a conexão, execute:

```sql
SELECT 1;
SELECT current_database();
SELECT current_user;
SELECT version();
```

Para encerrar a sessão:

    \q

Encerrar a sessão do psql não interrompe o PostgreSQL.

## 13. Conexão utilizando pgAdmin

No pgAdmin 4, registrar um novo servidor:

Servers > Register > Server

### General

    Name: Mini Cadastro - Docker

### Connection

    Host: 127.0.0.1
    Port: 5434
    Maintenance database: mini_cadastro
    Username: mini_cadastro
    Password: senha definida no .env

Após estabelecer a conexão, abrir o Query Tool
do banco mini_cadastro e executar:

```sql
SELECT current_database(), current_user, version();
```

Para consultar informações sobre a conexão:

```sql
SELECT inet_server_addr(), inet_server_port();
```

O PostgreSQL informa a porta interna 5432, embora
o pgAdmin utilize a porta externa 5434.

Isso ocorre devido ao mapeamento de portas do Docker.

## 14. Persistência dos dados

O armazenamento persistente é garantido, durante o
ciclo de recriação do container, pelo volume nomeado
configurado no Docker Compose.

Durante a Issue #8, foi realizado um experimento
para verificar esse comportamento.

### Preparação

Foi criada uma tabela experimental:

```sql
CREATE TABLE teste_persistencia (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);
```

Foi inserido um registro fictício:

```sql
INSERT INTO teste_persistencia (id, nome)
VALUES (1, 'João Silva');
```

A informação foi consultada e a gravação confirmada.

```sql
SELECT * FROM teste_persistencia;
```

### Execução

O container foi removido, preservando o volume:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env down
```

Depois, um novo container foi criado:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env up -d
```

### Verificação

Após recriar o container, a consulta foi executada novamente:

```sql
SELECT * FROM teste_persistencia;
```

Resultado obtido:

| id | nome |
| --- | --- |
| 1 | João Silva |

A informação permaneceu armazenada após a recriação
do container.

### Limpeza do experimento

Após a conclusão do teste, a tabela experimental
foi removida:

```sql
DROP TABLE teste_persistencia;
```

### Conclusão

O ciclo de vida do container é independente
do ciclo de vida do volume.

A persistência dos dados foi comprovada por meio
de um teste manual de infraestrutura.

Um volume persistente não substitui uma estratégia
de backup e recuperação de dados.

## 15. Gerenciamento do ciclo de vida

### Parar o container

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env stop
```

### Iniciar um container existente

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env start
```

### Reiniciar o container

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env restart
```

### Remover o container e a rede

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env down
```

O comando down preserva o volume nomeado por padrão.

### Atenção

O comando docker compose down -v também remove
o volume deste projeto, causando a perda dos dados
armazenados nele.

Não utilizar essa opção em operações rotineiras.

## 16. Solução de problemas

### Docker Engine indisponível

Erro:

    failed to connect to the docker API

Verificar se o Docker Desktop está em execução:

```powershell
docker version
```

### Porta ocupada

Verificar se existe um processo utilizando a porta:

```powershell
Get-NetTCPConnection -LocalPort 5434 -State Listen -ErrorAction SilentlyContinue
```

Identificar o processo antes de realizar qualquer alteração.

### Erro na configuração YAML

Erro:

    volumes must be a mapping

Verificar a indentação e os dois-pontos na declaração
do volume:

```yaml
volumes:
  postgres_data:
```

### Erro de conexão

Verificar:

- Se o container está em execução.
- Se o PostgreSQL está saudável.
- Se o host e a porta estão corretos.
- Se o usuário e a senha estão corretos.
- Se o nome do banco está correto.

### Consulta executada no banco incorreto

Executar:

```sql
SELECT current_database(), current_user, version();
```

Confirmar que a conexão corresponde ao banco mini_cadastro
do PostgreSQL executado no Docker.

### Erro de sintaxe SQL no psql

Verificar se a instrução foi finalizada com ponto e vírgula.

Caso exista uma instrução incompleta, utilizar Ctrl+C
ou o comando \r do psql para limpar a entrada.

## 17. Validações realizadas

- [x] Docker CLI disponível.
- [x] Docker Engine funcionando.
- [x] Docker Compose disponível.
- [x] Arquivo compose.yaml validado.
- [x] Credenciais ignoradas pelo Git.
- [x] Container PostgreSQL criado.
- [x] Healthcheck funcionando.
- [x] Volume persistente criado e montado.
- [x] Conexão interna via psql.
- [x] Conexão externa via pgAdmin.
- [x] Consultas SQL executadas.
- [x] Persistência após recriação do container.
- [x] Tabela experimental removida.

## 18. Conhecimentos desenvolvidos

- Arquitetura cliente-servidor.
- Imagens e containers Docker.
- Docker Compose e arquivos YAML.
- Variáveis de ambiente.
- Mapeamento de portas.
- Volumes e persistência.
- Parâmetros de conexão com banco de dados.
- Consultas SQL.
- Inspeção de logs.
- Diagnóstico de erros.
- Testes manuais de infraestrutura.

## 19. Organização do banco de dados

O banco mini_cadastro possui um schema destinado
aos exercícios manuais de SQL.

Estrutura do ambiente:

    PostgreSQL
    └── mini_cadastro
        ├── public
        └── laboratorio_sql
            └── usuarios

O schema laboratorio_sql contém as estruturas
e os registros utilizados durante os estudos.

O schema public será reservado para as futuras
migrations da aplicação, que deverão ser configuradas
para não gerenciar o schema laboratorio_sql.

A documentação dos scripts SQL está disponível
em [Laboratório SQL](./sql/README.md).

## 20. Ciclo de vida dos dados

O ambiente possui três recursos principais:

- Imagem: fornece o ambiente necessário para
  executar o PostgreSQL.
- Container: executa o serviço PostgreSQL.
- Volume: armazena os arquivos persistentes
  do banco de dados.

Os dados armazenados no volume nomeado
possuem um ciclo de vida independente
do container.

Dados armazenados exclusivamente na camada
gravável do container podem ser perdidos
quando esse container é removido.

O volume persistente preserva os dados durante
as operações de reinício e recriação do container,
desde que o próprio volume não seja removido.

Um volume não substitui uma estratégia
de backup e recuperação.

## 21. Validações de persistência realizadas

### Experimento 01 — Issue #8

- Criação de uma tabela experimental.
- Inserção de um registro fictício.
- Remoção do container preservando o volume.
- Recriação do container PostgreSQL.
- Confirmação da existência do registro.
- Remoção da tabela experimental.

Resultado: persistência validada após
a recriação do container.

### Experimento 02 — Issues #10 e #11

- Inserção de cinco usuários fictícios.
- Consulta e contagem dos registros.
- Reinício do serviço PostgreSQL.
- Reconexão utilizando pgAdmin.
- Nova consulta dos registros.

Resultado: os cinco usuários permaneceram
armazenados após o reinício do serviço.

## 22. Reprodução do ambiente

Para reproduzir o ambiente em outro computador:

1. Clonar o repositório.
2. Instalar e iniciar o Docker Desktop.
3. Criar infra/.env utilizando infra/.env.example.
4. Configurar uma senha local exclusiva.
5. Validar o arquivo compose.yaml.
6. Iniciar o PostgreSQL utilizando Docker Compose.
7. Confirmar que o serviço está healthy e estabelecer uma conexão utilizando psql ou pgAdmin.
8. Executar os scripts da pasta infra/sql
   na ordem numérica em um ambiente novo.
9. Consultar os registros inseridos.

Os scripts de criação da tabela e inserção
dos usuários não devem ser executados novamente
sobre uma estrutura já criada e preenchida.

As instruções completas de configuração,
operação e conexão estão registradas
nas seções anteriores deste documento.

Nenhuma credencial real deve ser versionada
no repositório.

## 23. Conclusão da Milestone 3

A infraestrutura de banco de dados foi
configurada, documentada e validada.

Foram desenvolvidos conhecimentos sobre:

- Docker e Docker Compose.
- Arquitetura cliente-servidor.
- Variáveis de ambiente.
- Mapeamento de portas.
- Volumes e persistência.
- Conexão com PostgreSQL.
- Modelagem de tabelas.
- Linguagem SQL.
- Restrições de integridade.
- Inserção e consulta de registros.
- Diagnóstico de erros.
- Reprodutibilidade de ambientes.

O projeto está preparado para avançar
para o desenvolvimento da API.

## 24. Próximas etapas

Milestone 4 — API e protocolo HTTP.

- Criação do endpoint POST /api/usuarios.
- Validação dos dados no servidor.
- Tratamento de erros e respostas HTTP.

Posteriormente, será realizada a integração
da aplicação com o banco utilizando Prisma ORM.

---

Projeto Mini Cadastro

Laboratório de Engenharia de Software

Milestone 3 — PostgreSQL e Docker

Issues #8, #9, #10 e #11
