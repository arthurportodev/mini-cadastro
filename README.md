
# Mini Cadastro

Laboratório prático de engenharia de software desenvolvido
para consolidar os conhecimentos adquiridos durante os
estudos no Curso.dev.

## 1. Objetivo do projeto

Construir uma aplicação web de cadastro de usuários,
utilizando nome, e-mail e senha, compreendendo todas as
etapas do desenvolvimento de software.

O objetivo não é apenas construir uma aplicação funcional,
mas desenvolver autonomia para planejar, implementar,
testar, versionar e manter sistemas de software.

## 2. Objetivos de aprendizado

- Fundamentos de JavaScript.
- Funções, condicionais e regras de negócio.
- Node.js e gerenciamento de dependências com npm.
- React e Next.js.
- Arquitetura e separação de responsabilidades.
- Protocolo HTTP e endpoints.
- APIs e comunicação entre front-end e back-end.
- PostgreSQL e SQL.
- Conexão com banco de dados.
- Migrations de banco de dados.
- Docker.
- Validação e normalização de dados.
- Armazenamento seguro de senhas com hash.
- Testes unitários e testes de integração.
- Git, GitHub e controle de versão.
- Integração contínua.

## 3. Tecnologias

### Tecnologias utilizadas atualmente

- JavaScript
- Node.js
- npm
- React 19.3.0
- Next.js 16.4.6 (App Router)
- ESLint
- PostgreSQL
- SQL
- Docker
- Docker Compose
- Git e GitHub
- Visual Studio Code
- Prisma ORM
- Argon2 (Argon2id)

### Tecnologias planejadas

- Vitest
- GitHub Actions

## 4. Arquitetura planejada

O fluxo principal da aplicação será:

Formulário de cadastro
        |
        v
Requisição HTTP
        |
        v
API de cadastro
        |
        v
Validação e regras de negócio
        |
        v
Conexão com banco de dados
        |
        v
PostgreSQL

Os testes automatizados verificarão o comportamento
das funções e a integração entre as partes do sistema.

## 5. Estrutura do projeto

    mini-cadastro/
    |-- app/
    |   |-- api/
    |   |-- page.js
    |   |-- layout.js
    |   |-- globals.css
    |   |-- page.module.css
    |-- components/
    |-- lib/
    |-- infra/
    |-- tests/
    |   |-- unit/
    |   |-- integration/
    |-- public/
    |-- .gitignore
    |-- package.json
    |-- package-lock.json
    |-- README.md

### Responsabilidades

| Diretório | Responsabilidade |
|---|---|
| app/ | Páginas e rotas da aplicação |
| app/api/ | Endpoints HTTP |
| components/ | Componentes da interface |
| lib/ | Funções e regras de negócio |
| infra/ | Infraestrutura e conexão com banco |
| tests/unit/ | Testes unitários |
| tests/integration/ | Testes de integração |
| public/ | Arquivos estáticos |

## 6. Pré-requisitos

Para executar o projeto localmente, é necessário ter:

- Git instalado.
- Node.js instalado.
- npm instalado.
- Visual Studio Code (recomendado).
- Windows com PowerShell, ambiente utilizado no laboratório.

Versões utilizadas no ambiente de desenvolvimento:

- Node.js: v24.18.0
- npm: 11.16.0

Verifique as versões instaladas:

```powershell
git --version
node -v
npm -v
```

## 7. Instalação

Clone o repositório:

```powershell
git clone https://github.com/arthurportodev/mini-cadastro.git
```

Acesse o diretório:

```powershell
cd mini-cadastro
```

Abra o projeto no VS Code:

```powershell
code .
```

Instale as dependências:

```powershell
npm ci
```

## 8. Executar a aplicação

Inicie o servidor de desenvolvimento:

```powershell
npm run dev
```

Acesse no navegador:

http://localhost:3000

A página inicial deverá apresentar o título Mini Cadastro.

Para encerrar o servidor, pressione Ctrl + C no terminal.

## 9. Comandos disponíveis

| Comando | Responsabilidade |
|---|---|
| npm ci | Instalar as dependências registradas no lockfile |
| npm run dev | Executar o servidor de desenvolvimento |
| npm run lint | Verificar problemas no código |
| npm run build | Gerar o build de produção |
| npm run start | Executar a aplicação após o build |

## 10. Validação da aplicação

Antes de integrar alterações à branch principal, execute:

```powershell
npm run lint
npm run build
```

Verifique também o funcionamento da aplicação no navegador.

Os testes automatizados serão introduzidos nas próximas
etapas do laboratório.

## 11. Solução de problemas comuns

### Node.js ou npm não reconhecido

Verifique se o Node.js está instalado e configurado
corretamente no PATH do sistema.

```powershell
node -v
npm -v
```

### Dependências não encontradas

Confirme que está na raiz do projeto, onde está localizado
o arquivo package.json, e execute:

```powershell
npm ci
```

### Porta 3000 ocupada

Encerre o servidor que está utilizando a porta ou execute:

```powershell
npm run dev -- --port 3001
```

Nesse caso, acesse http://localhost:3001.

### Aplicação não abre no navegador

Verifique se o servidor está em execução e observe
as mensagens apresentadas no terminal.

### Git não identifica diretórios vazios

O Git não rastreia diretórios vazios.

Neste projeto, utilizamos arquivos README.md para
preservar e documentar a estrutura dos diretórios.

### Não é possível excluir uma branch local

Confirme que não está utilizando a branch que deseja
excluir.

```powershell
git switch main
```

Após um squash merge, o Git pode impedir a exclusão
com -d, pois os commits originais não fazem parte
do histórico da main.

Antes de utilizar -D, confirme que as alterações foram
integradas e que não existem trabalhos pendentes.

## 12. Fluxo de desenvolvimento

Cada tarefa será organizada em uma Issue do GitHub.

O ciclo de desenvolvimento será:

1. Compreender o problema.
2. Planejar a solução.
3. Atualizar a branch main.
4. Criar uma branch de desenvolvimento.
5. Implementar a tarefa.
6. Executar e validar a implementação.
7. Criar commit.
8. Enviar a branch ao GitHub.
9. Abrir Pull Request.
10. Revisar as alterações.
11. Realizar merge.
12. Sincronizar a main local.
13. Excluir as branches utilizadas.

## 13. Progresso do projeto

- [x] Criar o repositório no GitHub.
- [x] Organizar Milestones e Issues.
- [x] Inicializar o projeto Next.js.
- [x] Criar a página inicial.
- [x] Estruturar os diretórios.
- [x] Documentar as responsabilidades dos diretórios.
- [x] Documentar e validar o setup.
- [x] Construir o formulário de cadastro.
- [x] Implementar normalização e validação de dados.
- [x] Construir a API de cadastro.
- [x] Configurar o banco de dados.
- [x] Implementar a persistência dos dados.
- [X] Integrar o formulário com a API.
- [x] Implementar o tratamento das respostas HTTP no front-end.
- [x] Validar o fluxo completo de cadastro
- [ ] Implementar testes automatizados.
- [ ] Configurar integração contínua.

O progresso será atualizado conforme a conclusão das
tarefas do laboratório.

## 14. Gerenciamento do projeto

O planejamento e o acompanhamento das tarefas são
realizados através do GitHub.

- [Milestones](https://github.com/arthurportodev/mini-cadastro/milestones)
- [Issues](https://github.com/arthurportodev/mini-cadastro/issues)
- [Pull Requests](https://github.com/arthurportodev/mini-cadastro/pulls)

## 15. Metodologia de aprendizado

Cada tarefa representa uma oportunidade de praticar
os fundamentos da engenharia de software.

Nosso processo de aprendizado é baseado em:

Compreender -> Executar -> Explicar -> Reproduzir sozinho.

A prioridade é desenvolver conhecimento, capacidade
de resolução de problemas e autonomia.

O projeto é o instrumento de aprendizado.

## 16. API de cadastro — Issue #12

### Objetivo

Implementar o primeiro endpoint HTTP da aplicação,
permitindo receber dados de cadastro em formato JSON
e retornar uma resposta ao cliente.

### Arquivo responsável

app/api/usuarios/route.js

### Endpoint

- Método: POST
- Rota: /api/usuarios
- URL: http://localhost:3000/api/usuarios
- Content-Type: application/json

### Responsabilidades

- Receber requisições HTTP.
- Interpretar o corpo JSON.
- Inspecionar o método HTTP.
- Inspecionar o Content-Type.
- Identificar os tipos dos campos recebidos.
- Retornar uma resposta HTTP em formato JSON.
- Evitar a exposição de senhas nos logs e respostas.

### Exemplo de requisição

```json
{
    "nome": "Maria Souza",
    "email": "maria@example.com",
    "senha": "senhaFicticia123"
}
```

Os dados apresentados são exclusivamente fictícios.

### Exemplo de resposta

Status HTTP: 200 OK

```json
{
    "mensagem": "Dados recebidos com sucesso!"
}
```

O status 200 confirma o processamento da requisição,
mas não representa um cadastro persistido no banco.

### Testar o endpoint

No primeiro terminal, iniciar a aplicação:

```powershell
npm run dev
```

No segundo terminal, preparar os dados:

```powershell
$dados = @{
    nome = "Maria Souza"
    email = "maria@example.com"
    senha = "senhaFicticia123"
} | ConvertTo-Json
```

Enviar a requisição:

```powershell
$resposta = Invoke-WebRequest `
    -Uri "http://localhost:3000/api/usuarios" `
    -Method POST `
    -ContentType "application/json" `
    -Body $dados `
    -UseBasicParsing
```

Inspecionar a resposta:

```powershell
$resposta.StatusCode
$resposta.Headers
$resposta.Content
```

### Validações realizadas

| Experimento | Resultado | Status |
| --- | --- | --- |
| POST com JSON válido | HTTP 200 | Aprovado |
| Inspeção dos campos | Tipos identificados | Aprovado |
| Inspeção da resposta | Status, headers e body | Aprovado |
| GET pelo navegador | HTTP 405 | Aprovado |
| POST com dados incompletos | HTTP 200 | Comportamento esperado nesta etapa |

### Conhecimentos desenvolvidos

- Arquitetura cliente-servidor.
- API e endpoints.
- Protocolo HTTP.
- Métodos GET e POST.
- Request e Response.
- Headers e Body.
- JSON e objetos JavaScript.
- Serialização e desserialização.
- Funções assíncronas.
- Promises, async e await.
- Route Handlers do Next.js.
- Códigos de status HTTP.
- Diferença entre console.log e return.

### Limitações atuais

O endpoint ainda não realiza:

- Validação dos campos no servidor.
- Tratamento de JSON malformado.
- Integração com o PostgreSQL.
- Geração de hashes de senhas.
- Persistência de usuários.
- Integração com o formulário.

Uma requisição com campos ausentes ainda recebe
HTTP 200, pois a validação não foi implementada.

### Próxima etapa

Issue #13 — Implementar validação dos dados recebidos.

A API deverá verificar os dados no servidor,
independentemente das validações realizadas
no front-end.

## 17. Validação no back-end — Issue #13

### Objetivo

Implementar a validação dos dados recebidos pela API,
garantindo que o servidor rejeite informações inválidas,
independentemente das validações realizadas no front-end.

### Arquivos envolvidos

| Arquivo | Responsabilidade |
| --- | --- |
| app/api/usuarios/route.js | Receber, processar e validar requisições. |
| lib/normalizacao.js | Normalizar nome e e-mail. |
| lib/validacao.js | Validar os dados do usuário. |

As funções de normalização e validação desenvolvidas
na Milestone 2 foram reutilizadas no back-end.

### Fluxo de processamento

    Requisição HTTP
           |
           v
    Interpretar JSON
           |
           v
    Validar estrutura dos dados
           |
           v
    Normalizar informações
           |
           v
    Validar informações
           |
           v
    Existem erros?
           |
       +---+---+
       |       |
      SIM     NÃO
       |       |
       v       v
    HTTP 400  HTTP 200

### Tratamento de exceções

A estrutura try/catch foi utilizada para tratar
falhas durante a leitura e interpretação do JSON.

```javascript
let dados;

try {
    dados = await request.json();
} catch {
    return Response.json({
        mensagem: "JSON inválido."
    }, {
        status: 400
    });
}
```

Quando a interpretação do JSON falha, a API
retorna uma resposta HTTP controlada, encerrando
o processamento daquela requisição.

Os detalhes internos da exceção não são
expostos ao cliente.

### Validação da estrutura

Antes de acessar as propriedades recebidas,
a API verifica se o conteúdo representa
um objeto adequado para processamento.

São rejeitados valores nulos, arrays e valores
que não sejam objetos.

Um JSON sintaticamente válido não representa
necessariamente um objeto de cadastro válido.

### Normalização dos dados

As funções normalizarNome e normalizarEmail
são executadas antes da validação.

O nome tem os espaços desnecessários removidos.

O e-mail tem os espaços externos removidos
e é convertido para letras minúsculas.

A senha permanece inalterada.

### Regras de validação

- Nome obrigatório e não vazio.
- E-mail com formato válido.
- Senha com pelo menos oito caracteres.

A função validarUsuario retorna um objeto
contendo os erros identificados.

A quantidade de erros é verificada utilizando
Object.keys(erros).length.

Caso existam erros, a requisição é rejeitada.

### Exemplo de resposta válida

Status HTTP: 200 OK

```json
{
    "mensagem": "Dados validados com sucesso!"
}
```

O status 200 indica que os dados passaram
pelas regras de validação atuais.

Nenhum usuário foi persistido no banco de dados.

### Exemplo de resposta inválida

Status HTTP: 400 Bad Request

```json
{
    "mensagem": "Dados inválidos.",
    "erros": {
        "email": "Informe um e-mail válido.",
        "senha": "A senha deve ter pelo menos 8 caracteres."
    }
}
```

As respostas informam os campos inválidos
sem retornar os valores sensíveis recebidos.

### Validações realizadas

| Experimento | Resultado | Status |
| --- | --- | --- |
| Dados válidos | HTTP 200 | Aprovado |
| Campos ausentes | HTTP 400 | Aprovado |
| E-mail inválido | HTTP 400 | Aprovado |
| Senha curta | HTTP 400 | Aprovado |
| Nome vazio | HTTP 400 | Aprovado |
| JSON malformado | HTTP 400 | Aprovado |
| JSON contendo null | HTTP 400 | Aprovado |
| JSON contendo array | HTTP 400 | Aprovado |
| Dados válidos após normalização | HTTP 200 | Aprovado |

Os experimentos foram executados manualmente
utilizando PowerShell e curl.exe como cliente HTTP.

A transformação exata dos dados normalizados
será verificada posteriormente nos testes unitários.

### Reproduzir os experimentos

Iniciar o servidor de desenvolvimento:

```powershell
npm run dev
```

Em outro terminal, criar a função de teste:

```powershell
function Testar-Api($json) {
    $json | curl.exe -i -sS -X POST `
        "http://localhost:3000/api/usuarios" `
        -H "Content-Type: application/json" `
        --data-binary "@-"
}
```

Enviar uma requisição válida:

```powershell
Testar-Api '{"nome":"Maria Souza","email":"maria@example.com","senha":"senhaFicticia123"}'
```

Enviar uma requisição com campos ausentes:

```powershell
Testar-Api '{"nome":"Maria Souza"}'
```

Enviar um JSON malformado:

```powershell
Testar-Api '{nome: "Maria Souza"}'
```

Os dados utilizados nos experimentos são fictícios.

### Decisões técnicas

- Reutilizar funções puras de normalização e validação.
- Validar os dados tanto no cliente quanto no servidor.
- Tratar exceções durante a interpretação do JSON.
- Verificar a estrutura antes de acessar propriedades.
- Utilizar retorno antecipado para rejeitar requisições.
- Não modificar a senha durante a normalização.
- Não expor senhas ou detalhes internos nas respostas.
- Manter a API independente do banco nesta etapa.

### Conhecimentos desenvolvidos

- Tratamento de exceções.
- Estruturas try e catch.
- Promises, async e await.
- Escopo de variáveis.
- Diferenças entre let e const.
- Reutilização de funções.
- Importação e exportação de módulos.
- Operadores lógicos.
- Verificação de tipos.
- Condicionais.
- Object.keys().
- Retorno antecipado (early return).
- Validação no servidor.
- Fronteira de confiança entre cliente e servidor.
- Respostas HTTP 200 e 400.

### Limitações atuais

A API ainda não realiza:

- Integração com o PostgreSQL.
- Persistência de usuários.
- Verificação de e-mails duplicados no banco.
- Geração segura de hashes de senhas.
- Integração com o formulário.
- Testes automatizados.

### Próxima etapa

Issue #14 — Definir respostas e códigos de status HTTP.

Padronizar o contrato da API e definir o comportamento
esperado para situações de sucesso, dados inválidos,
conflitos e erros internos do servidor.

## 18. Contrato da API e respostas HTTP — Issue #14

### Objetivo

Estabelecer um contrato consistente de comunicação
entre cliente e servidor, padronizando as respostas
da API e os códigos de status HTTP.

### Endpoint

| Propriedade | Valor |
| --- | --- |
| Método HTTP | POST |
| Rota | /api/usuarios |
| Content-Type | application/json |
| Arquivo | app/api/usuarios/route.js |

### Contrato de entrada

A API espera receber um objeto JSON contendo
os seguintes campos:

| Campo | Tipo | Obrigatório |
| --- | --- | --- |
| nome | string | Sim |
| email | string | Sim |
| senha | string | Sim |

Exemplo de requisição:

```json
{
    "nome": "Maria Souza",
    "email": "maria@example.com",
    "senha": "senhaFicticia123"
}
```

Os dados utilizados nos exemplos são fictícios.

### Contrato de saída

Todas as respostas construídas pelo Route Handler
seguem a mesma estrutura JSON.

| Propriedade | Tipo | Responsabilidade |
| --- | --- | --- |
| sucesso | boolean | Indicar o resultado da operação. |
| codigo | string | Identificar programaticamente o resultado. |
| mensagem | string | Apresentar uma informação compreensível. |
| erros | object | Detalhar erros de validação dos campos. |

O campo codigo permite identificar o resultado
sem depender do conteúdo textual da mensagem.

### Função criarResposta

A construção das respostas HTTP foi centralizada
em uma função auxiliar.

```javascript
function criarResposta(
    status,
    sucesso,
    codigo,
    mensagem,
    erros = {}
) {
    return Response.json({
        sucesso,
        codigo,
        mensagem,
        erros
    }, {
        status
    });
}
```

Essa função centraliza a estrutura das respostas,
reduz a repetição de código e facilita futuras
alterações no contrato da API.

O parâmetro erros possui um objeto vazio
como valor padrão.

### Códigos de status HTTP

| Status | Significado | Situação |
| --- | --- | --- |
| 200 | OK | Dados validados com sucesso. |
| 201 | Created | Reservado para cadastro persistido. |
| 400 | Bad Request | Requisição ou dados inválidos. |
| 405 | Method Not Allowed | Método HTTP não permitido. |
| 409 | Conflict | Reservado para e-mail duplicado. |
| 500 | Internal Server Error | Falha interna inesperada. |

Os códigos 201 e 409 serão implementados
durante a Milestone 5, após a integração
com o banco de dados.

O código 405 é tratado automaticamente
pelo Next.js e não necessariamente segue
o contrato JSON do Route Handler.

### Códigos internos da aplicação

| Código | HTTP | Significado |
| --- | --- | --- |
| DADOS_VALIDADOS | 200 | Dados aprovados na validação. |
| JSON_INVALIDO | 400 | JSON sintaticamente inválido. |
| FORMATO_INVALIDO | 400 | Estrutura incompatível. |
| DADOS_INVALIDOS | 400 | Campos não atendem às regras. |
| ERRO_INTERNO | 500 | Falha inesperada no processamento. |

### Resposta de sucesso

Status HTTP: 200 OK

```json
{
    "sucesso": true,
    "codigo": "DADOS_VALIDADOS",
    "mensagem": "Dados validados com sucesso!",
    "erros": {}
}
```

O status 200 confirma a validação dos dados,
mas não representa um cadastro persistido.

### Resposta de validação

Status HTTP: 400 Bad Request

```json
{
    "sucesso": false,
    "codigo": "DADOS_INVALIDOS",
    "mensagem": "Dados inválidos.",
    "erros": {
        "email": "Informe um e-mail válido."
    }
}
```

### Resposta para JSON malformado

Status HTTP: 400 Bad Request

```json
{
    "sucesso": false,
    "codigo": "JSON_INVALIDO",
    "mensagem": "JSON inválido.",
    "erros": {}
}
```

### Resposta para estrutura inválida

Status HTTP: 400 Bad Request

```json
{
    "sucesso": false,
    "codigo": "FORMATO_INVALIDO",
    "mensagem": "Formato dos dados inválido.",
    "erros": {}
}
```

### Resposta de erro interno

Status HTTP: 500 Internal Server Error

```json
{
    "sucesso": false,
    "codigo": "ERRO_INTERNO",
    "mensagem": "Erro interno do servidor.",
    "erros": {}
}
```

Os detalhes internos da exceção não são
retornados ao cliente.

### Tratamento de exceções

A API utiliza dois níveis de tratamento
de exceções.

O bloco interno trata erros de sintaxe
durante a interpretação do JSON.

O operador instanceof identifica se a exceção
capturada é uma instância de SyntaxError.

Quando a exceção não corresponde a um
SyntaxError, ela é relançada utilizando throw.

O bloco externo captura exceções inesperadas
e retorna uma resposta HTTP 500 padronizada.

### Fluxo de processamento

    Requisição HTTP
           |
           v
    Interpretar JSON
           |
           v
    Validar estrutura
           |
           v
    Normalizar dados
           |
           v
    Validar dados
           |
           v
    Construir resposta
           |
           v
    HTTP 200 ou HTTP 400

    Exceção inesperada
           |
           v
    Tratamento externo
           |
           v
    HTTP 500

### Validações realizadas

| Experimento | HTTP | Código da aplicação |
| --- | --- | --- |
| Dados válidos | 200 | DADOS_VALIDADOS |
| Campos ausentes | 400 | DADOS_INVALIDOS |
| E-mail inválido | 400 | DADOS_INVALIDOS |
| Senha curta | 400 | DADOS_INVALIDOS |
| Nome vazio | 400 | DADOS_INVALIDOS |
| JSON malformado | 400 | JSON_INVALIDO |
| Valor nulo | 400 | FORMATO_INVALIDO |
| Array | 400 | FORMATO_INVALIDO |
| Normalização | 200 | DADOS_VALIDADOS |
| Erro interno simulado | 500 | ERRO_INTERNO |
| Recuperação após simulação | 200 | DADOS_VALIDADOS |

Os experimentos foram realizados manualmente
utilizando PowerShell e curl.exe.

### Simulação de falha interna

Uma exceção foi introduzida temporariamente
no código utilizando:

```javascript
throw new Error("Falha interna simulada.");
```

O objetivo foi verificar a propagação da exceção
entre os blocos try/catch e o retorno
da resposta HTTP 500.

Após o experimento, a simulação foi removida
e o funcionamento normal da API foi verificado
novamente.

Nenhuma simulação de erro permanece
na implementação definitiva.

### Segurança das respostas

- Não retornar senhas.
- Não retornar hashes de senhas.
- Não retornar stack traces.
- Não expor detalhes internos das exceções.
- Não confiar exclusivamente na validação do cliente.
- Não retornar valores sensíveis recebidos.

### Decisões técnicas

- Centralizar a construção das respostas.
- Padronizar o formato JSON.
- Utilizar códigos internos da aplicação.
- Diferenciar erros de entrada e erros internos.
- Reutilizar as funções existentes de validação.
- Manter a API independente do banco nesta etapa.
- Reservar HTTP 201 para persistência efetiva.
- Reservar HTTP 409 para conflitos de unicidade.

### Conhecimentos desenvolvidos

- API Design.
- Contratos de comunicação.
- Categorias de status HTTP.
- Funções auxiliares.
- Composição de funções.
- Parâmetros com valores padrão.
- Propriedades abreviadas de objetos.
- Abstração.
- DRY — Don't Repeat Yourself.
- Tratamento de exceções.
- Blocos try/catch aninhados.
- Operador instanceof.
- Instrução throw.
- Objetos Error.
- Propagação de exceções.
- Injeção controlada de falhas.
- Testes manuais de regressão.

### Limitações atuais

A API ainda não realiza:

- Integração com PostgreSQL.
- Configuração do Prisma ORM.
- Persistência de usuários.
- Verificação de e-mails duplicados no banco.
- Geração segura de hashes de senhas.
- Integração com o formulário.
- Testes automatizados.

### Conclusão da Milestone 4

A API de cadastro foi implementada,
validada e documentada.

O servidor está preparado para receber,
interpretar, normalizar e validar dados,
retornando respostas HTTP padronizadas.

### Próxima etapa

Milestone 5 — Prisma e persistência de dados.

Integrar a aplicação ao PostgreSQL,
implementar a modelagem utilizando Prisma,
executar migrations e persistir usuários
com segurança.

## 19. Configuração do Prisma ORM — Issue #15

### Objetivo

Estabelecer a comunicação entre a aplicação JavaScript
e o PostgreSQL utilizando Prisma ORM, adaptador
e driver de banco de dados.

### Dependências instaladas

| Dependência | Versão | Responsabilidade |
| --- | --- | --- |
| prisma | 7.10.1 | Ferramenta de linha de comando |
| @prisma/client | 7.10.1 | Cliente de acesso ao banco |
| @prisma/adapter-pg | 7.10.1 | Adaptador PostgreSQL |
| pg | 8.23.1 | Driver PostgreSQL |
| dotenv | 18.0.10 | Carregamento de variáveis de ambiente |

### Arquivos envolvidos

| Arquivo | Responsabilidade |
| --- | --- |
| prisma/schema.prisma | Configuração e modelagem |
| prisma7.config.ts | Configuração das ferramentas Prisma |
| lib/prisma.js | Cliente reutilizável |
| .env | Configuração privada da conexão |
| .env.example | Exemplo da variável de ambiente |
| .gitignore | Proteção de credenciais e arquivos gerados |
| package.json | Dependências do projeto |
| package-lock.json | Versionamento das dependências |

### Arquitetura da conexão

    JavaScript / Node.js
            |
            v
       Prisma Client
            |
            v
       PrismaPg
            |
            v
       Driver pg
            |
            v
       PostgreSQL

### Configuração do ambiente

O PostgreSQL executado no Docker durante
a Milestone 3 foi reutilizado.

| Propriedade | Valor |
| --- | --- |
| Host | 127.0.0.1 |
| Porta externa | 5434 |
| Porta interna | 5432 |
| Banco | mini_cadastro |
| Usuário | mini_cadastro |
| Schema da aplicação | public |
| Schema de exercícios | laboratorio_sql |

A conexão é configurada utilizando a variável
de ambiente DATABASE_URL.

Exemplo sem credenciais reais:

```dotenv
DATABASE_URL="postgresql://mini_cadastro:SUA_SENHA@127.0.0.1:5434/mini_cadastro?schema=public"
```

Os arquivos .env da aplicação e da infraestrutura
não devem ser versionados.

### Reproduzir a configuração

Instalar as dependências:

```powershell
npm ci
```

Configurar os arquivos .env da raiz e da
infraestrutura conforme seus arquivos de exemplo.

Iniciar o PostgreSQL:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env up -d
```

Validar o schema:

```powershell
npx prisma validate
```

Gerar o Prisma Client:

```powershell
npx prisma generate
```

Testar a conexão pelo Prisma CLI:

```powershell
"SELECT 1;" | npx prisma db execute --stdin
```

### Geração do Prisma Client

O comando prisma generate produz o cliente
personalizado com base no schema.prisma.

Os arquivos são gerados no diretório:

generated/prisma/

A geração do cliente não cria tabelas
nem modifica a estrutura do banco de dados.

O diretório gerado não é versionado e deve
ser recriado ao configurar um novo ambiente
ou alterar o schema.

### Cliente reutilizável

O arquivo lib/prisma.js centraliza a criação
e disponibilização do Prisma Client.

A implementação utiliza:

- Variáveis de ambiente.
- Validação da configuração.
- Adaptador PrismaPg.
- Instanciação do Prisma Client.
- Reutilização da instância com globalThis.
- Exportação do cliente para outros módulos.

A reutilização da instância ajuda a evitar
a criação desnecessária de clientes e pools
de conexões durante o desenvolvimento.

### Separação dos schemas

O schema laboratorio_sql permanece destinado
aos exercícios realizados manualmente.

O schema public será utilizado pelas tabelas
gerenciadas pela aplicação.

O modelo Usuario foi declarado inicialmente
para permitir a geração do Prisma Client.

A criação da tabela por migration será
realizada na Issue #16.

### Experimento de conexão

Foi criado temporariamente o endpoint:

GET /api/teste-banco

A consulta foi executada pelo Prisma Client
utilizando o método $queryRaw.

```sql
SELECT
    1 AS conectado,
    current_database() AS banco,
    current_schema() AS schema;
```

Resultado obtido:

```json
{
    "sucesso": true,
    "mensagem": "Banco conectado com sucesso!",
    "resultado": [
        {
            "conectado": 1,
            "banco": "mini_cadastro",
            "schema": "public"
        }
    ]
}
```

### Experimento de indisponibilidade

O PostgreSQL foi interrompido temporariamente
para verificar o tratamento de exceções.

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env stop postgres
```

A aplicação retornou HTTP 500:

```json
{
    "sucesso": false,
    "mensagem": "Falha na conexão com o banco."
}
```

Após iniciar novamente o PostgreSQL:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env start postgres
```

A comunicação foi restabelecida e a API
voltou a retornar HTTP 200.

O endpoint temporário foi removido após
a conclusão dos experimentos.

### Validações realizadas

| Experimento | Resultado |
| --- | --- |
| Instalação das dependências | Aprovado |
| Compatibilidade das versões Prisma | Aprovado |
| Validação do schema | Aprovado |
| Conexão pelo Prisma CLI | Aprovado |
| Geração do Prisma Client | Aprovado |
| Consulta pelo código JavaScript | HTTP 200 |
| Identificação do banco e schema | Aprovado |
| Indisponibilidade do banco | HTTP 500 |
| Recuperação da conexão | HTTP 200 |

### Segurança e pendências

As credenciais são mantidas em arquivos
de ambiente ignorados pelo Git.

A instalação das dependências apresentou
quatro vulnerabilidades conhecidas:

- Três de gravidade alta.
- Uma de gravidade crítica.

A investigação foi adiada nesta etapa
em razão do caráter didático e local
do projeto.

As vulnerabilidades e os avisos de execução
de scripts do npm deverão ser avaliados
antes de qualquer utilização em produção.

### Conhecimentos desenvolvidos

- Object-Relational Mapping (ORM).
- Drivers de banco de dados.
- Adaptadores.
- Strings de conexão.
- Variáveis de ambiente.
- Gerenciamento de dependências.
- Prisma CLI.
- Prisma Client.
- Geração de código.
- Instanciação de objetos.
- Operador new.
- Objeto globalThis.
- Reutilização de instâncias.
- Pool de conexões.
- Consultas SQL com $queryRaw.
- Operações assíncronas.
- Tratamento de exceções do banco.
- Indisponibilidade e recuperação de serviços.
- Separação de responsabilidades.

### Limitações atuais

- Nenhuma migration foi executada nesta etapa.
- Nenhum usuário foi persistido pela aplicação.
- O endpoint de cadastro ainda não utiliza Prisma.
- O formulário ainda não está integrado à API.

### Próxima etapa

Issue #16 — Criar o modelo e a migração de usuários.

Aprofundar a modelagem de dados, gerar a primeira
migration e criar a tabela de usuários no PostgreSQL.

## 20. Modelagem e migration de usuários — Issue #16

### Objetivo

Criar a estrutura de armazenamento dos usuários
da aplicação utilizando Prisma Migrate, garantindo
integridade, versionamento e reprodutibilidade
da estrutura do banco de dados.

### Modelo Usuario

```prisma
model Usuario {
    id        Int    @id @default(autoincrement())
    nome      String
    email     String @unique
    senhaHash String
}
```

### Estrutura do modelo

| Campo | Tipo | Responsabilidade |
| --- | --- | --- |
| id | Int | Identificador único |
| nome | String | Nome do usuário |
| email | String | E-mail único |
| senhaHash | String | Armazenamento do hash da senha |

Todos os campos são obrigatórios.

O identificador é gerado automaticamente
pelo PostgreSQL.

O e-mail possui uma restrição de unicidade.

### Geração da migration

A migration inicial foi gerada utilizando:

```powershell
npx prisma migrate dev --name criar_tabela_usuarios --create-only
```

O parâmetro create-only permitiu gerar e analisar
o SQL antes de aplicar a alteração ao banco.

### Estrutura dos arquivos

    prisma/
    ├── schema.prisma
    └── migrations/
        ├── 20261205085843_criar_tabela_usuarios/
        │   └── migration.sql
        └── migration_lock.toml

### SQL gerado

```sql
-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key"
ON "Usuario"("email");
```

### Aplicação da migration

```powershell
npx prisma migrate dev
```

Verificação do estado das migrations:

```powershell
npx prisma migrate status
```

Geração do Prisma Client:

```powershell
npx prisma generate
```

### Responsabilidades dos arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| schema.prisma | Descrever a estrutura desejada |
| migration.sql | Definir as alterações SQL |
| migration_lock.toml | Registrar o provedor do banco |
| prisma7.config.ts | Configurar as ferramentas Prisma |
| lib/prisma.js | Disponibilizar o cliente |
| generated/prisma/ | Armazenar o código gerado |

Os arquivos de migration são versionados.

Os arquivos gerados do Prisma Client
não são versionados.

### Shadow database

O Prisma Migrate utiliza um banco auxiliar
para reproduzir o histórico de migrations,
identificar divergências estruturais e
analisar as alterações durante o desenvolvimento.

Esse banco auxiliar não deve ser confundido
com o banco de desenvolvimento ou com o banco
criado manualmente para os experimentos.

### Histórico de migrations

O Prisma mantém a tabela _prisma_migrations
para registrar as migrations executadas.

Consulta de verificação:

```sql
SELECT
    migration_name,
    started_at,
    finished_at,
    applied_steps_count,
    rolled_back_at
FROM public._prisma_migrations;
```

Essa tabela não deve ser modificada manualmente.

### Organização dos schemas

| Schema | Tabela | Finalidade |
| --- | --- | --- |
| laboratorio_sql | usuarios | Exercícios SQL |
| public | Usuario | Usuários da aplicação |
| public | _prisma_migrations | Histórico de migrations |

A estrutura dos exercícios da Milestone 3
permanece separada da estrutura da aplicação.

### Experimento de reprodutibilidade

Foi criado um banco separado denominado:

mini_cadastro_migration_teste

A conexão foi direcionada temporariamente
ao banco de testes, sem modificar o arquivo
.env original.

A migration existente foi aplicada utilizando:

```powershell
npx prisma migrate deploy
```

A reprodução foi verificada utilizando:

```powershell
npx prisma migrate status
```

Consulta realizada no pgAdmin:

```sql
SELECT
    table_schema,
    table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

Foram identificadas as tabelas Usuario
e _prisma_migrations no banco de testes.

### Diferença entre os comandos

| Comando | Responsabilidade |
| --- | --- |
| prisma validate | Validar o schema |
| prisma generate | Gerar o Prisma Client |
| prisma migrate dev | Desenvolver e aplicar migrations |
| prisma migrate deploy | Aplicar migrations existentes |
| prisma migrate status | Verificar o estado das migrations |

### Experimento de unicidade

Foi inserido um usuário fictício
no banco separado de testes.

Posteriormente, foi realizada outra
tentativa de inserção utilizando
o mesmo endereço de e-mail.

O PostgreSQL rejeitou a operação.

Resultado:

    SQLSTATE: 23505
    duplicate key value violates unique constraint
    "Usuario_email_key"

A consulta de contagem retornou apenas
um usuário, comprovando a rejeição
da segunda inserção.

Os registros experimentais foram removidos
após a conclusão dos testes.

A conexão original com o banco
mini_cadastro foi restaurada.

### Validações realizadas

| Experimento | Resultado |
| --- | --- |
| Validação do schema | Aprovado |
| Geração da migration | Aprovado |
| Inspeção do SQL gerado | Aprovado |
| Aplicação da migration | Aprovado |
| Inspeção da tabela | Aprovado |
| Inspeção dos índices | Aprovado |
| Inspeção do histórico | Aprovado |
| Reprodução em banco separado | Aprovado |
| Rejeição de e-mail duplicado | SQLSTATE 23505 |
| Contagem após tentativa duplicada | 1 registro |
| Limpeza dos registros experimentais | Concluída |
| Restauração da conexão original | Concluída |

### Decisões técnicas

- Utilizar migrations para controlar a estrutura.
- Inspecionar o SQL antes de aplicar alterações.
- Versionar os arquivos de migration.
- Manter os exercícios SQL separados da aplicação.
- Garantir a unicidade do e-mail no PostgreSQL.
- Utilizar um banco separado para experimentos.
- Evitar operações destrutivas no banco original.
- Não armazenar senhas reais em texto puro.

### Conhecimentos desenvolvidos

- Modelagem de dados.
- Entidades e atributos.
- Prisma Schema Language.
- Tipos de dados.
- Chaves primárias.
- Restrições de integridade.
- Índices de banco de dados.
- Unique Index.
- SERIAL e sequências.
- Migrations.
- Shadow database.
- Versionamento da estrutura do banco.
- Histórico de migrations.
- Reprodutibilidade de ambientes.
- Isolamento de bancos de dados.
- SQLSTATE.
- Testes negativos.
- Inspeção de metadados do PostgreSQL.

### Limitações atuais

- A API ainda não realiza a persistência de usuários.
- O hash de senha ainda não foi implementado.
- A API ainda não trata conflitos de e-mail.
- O formulário ainda não está integrado à API.

### Próxima etapa

Issue #17 — Implementar hash de senha
e cadastro no banco.

Integrar o endpoint POST /api/usuarios
ao Prisma Client, persistir usuários
no PostgreSQL e tratar conflitos
de unicidade.

## 21. Hash de senha e persistência — Issue #17

### Objetivo

Implementar a persistência de usuários no PostgreSQL
através da API de cadastro, utilizando Prisma Client
e hash seguro de senhas.

### Dependência instalada

| Dependência | Versão | Responsabilidade |
| --- | --- | --- |
| argon2 | 0.45.2 | Geração e verificação de hashes de senhas |

### Arquivos trabalhados

| Arquivo | Responsabilidade |
| --- | --- |
| lib/senha.js | Geração do hash da senha |
| lib/prisma.js | Cliente reutilizável de acesso ao banco |
| app/api/usuarios/route.js | Processamento e persistência |
| package.json | Registro da nova dependência |
| package-lock.json | Versionamento das dependências |

O cliente Prisma implementado na Issue #15
foi reutilizado nesta tarefa.

### Hash de senha

Foi utilizado o algoritmo Argon2id para proteger
as senhas antes da persistência.

A geração do hash foi centralizada na função
gerarHashSenha(), localizada em lib/senha.js.

```javascript
import argon2 from "argon2";

export async function gerarHashSenha(senha) {

    return await argon2.hash(senha, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1
    });

}
```

### Configuração do Argon2id

| Parâmetro | Valor |
| --- | --- |
| Algoritmo | Argon2id |
| Custo de memória | 19456 KiB |
| Iterações | 2 |
| Paralelismo | 1 |

O salt é gerado automaticamente pela biblioteca.

### Experimentos de hash

| Experimento | Resultado |
| --- | --- |
| Hashes diferentes para a mesma senha | true |
| Hash diferente da senha original | true |
| Identificação do algoritmo Argon2id | true |
| Verificação de senha correta | true |
| Verificação de senha incorreta | false |

Os experimentos foram realizados isoladamente,
antes da integração com a API.

### Fluxo de processamento

    Requisição HTTP POST
            |
            v
    Interpretar JSON
            |
            v
    Normalizar dados
            |
            v
    Validar dados
            |
            v
    Gerar hash da senha
            |
            v
    Prisma Client
            |
            v
    PostgreSQL
            |
            v
    HTTP 201 Created

### Persistência de usuários

A inserção dos registros é realizada utilizando
o método create() do Prisma Client.

```javascript
const senhaHash = await gerarHashSenha(usuario.senha);

const usuarioCriado = await prisma.usuario.create({
    data: {
        nome: usuario.nome,
        email: usuario.email,
        senhaHash: senhaHash
    },
    select: {
        id: true,
        nome: true,
        email: true
    }
});
```

O objeto data determina os campos armazenados.

O objeto select determina os campos retornados
pela operação do Prisma.

A senha original e seu hash não são retornados
ao cliente.

### Evolução do contrato da API

| Propriedade | Tipo | Responsabilidade |
| --- | --- | --- |
| sucesso | boolean | Resultado da operação |
| codigo | string | Identificação do resultado |
| mensagem | string | Informação ao cliente |
| erros | object | Detalhamento da validação |
| dados | object ou null | Resultado da operação |

A propriedade dados foi acrescentada ao contrato
para transportar os campos do usuário cadastrado.

### Resposta de cadastro

Status HTTP: 201 Created

```json
{
    "sucesso": true,
    "codigo": "USUARIO_CRIADO",
    "mensagem": "Usuário cadastrado com sucesso!",
    "erros": {},
    "dados": {
        "id": 1,
        "nome": "Maria Souza",
        "email": "maria.issue17@example.com"
    }
}
```

### Tratamento de unicidade

O PostgreSQL garante a unicidade do e-mail
através do índice Usuario_email_key.

A API identifica a violação de unicidade
utilizando a classe PrismaClientKnownRequestError
e o código P2002.

```javascript
if (
    erro instanceof Prisma.PrismaClientKnownRequestError &&
    erro.code === "P2002"
) {
    return criarResposta(
        409,
        false,
        "EMAIL_DUPLICADO",
        "Este e-mail já está cadastrado.",
        {
            email: "Este e-mail já está cadastrado."
        }
    );
}
```

### Relação entre os códigos de erro

| Camada | Código | Significado |
| --- | --- | --- |
| PostgreSQL | 23505 | Violação de unicidade |
| Prisma | P2002 | Violação de restrição única |
| HTTP | 409 | Conflito |

### Resposta de conflito

Status HTTP: 409 Conflict

```json
{
    "sucesso": false,
    "codigo": "EMAIL_DUPLICADO",
    "mensagem": "Este e-mail já está cadastrado.",
    "erros": {
        "email": "Este e-mail já está cadastrado."
    },
    "dados": null
}
```

### Códigos HTTP implementados

| HTTP | Código da aplicação |
| --- | --- |
| 201 | USUARIO_CRIADO |
| 400 | DADOS_INVALIDOS |
| 400 | JSON_INVALIDO |
| 400 | FORMATO_INVALIDO |
| 409 | EMAIL_DUPLICADO |
| 500 | ERRO_INTERNO |

### Experimento de indisponibilidade

O PostgreSQL foi interrompido temporariamente
durante uma tentativa de cadastro.

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env stop postgres
```

A API retornou HTTP 500, sem expor informações
internas da exceção.

Após iniciar novamente o PostgreSQL:

```powershell
docker compose -f infra/compose.yaml --env-file infra/.env start postgres
```

A comunicação foi restabelecida e uma nova
requisição retornou HTTP 201.

### Verificação do armazenamento

A persistência foi verificada utilizando o pgAdmin.

```sql
SELECT
    id,
    nome,
    email,
    "senhaHash" LIKE '$argon2id$%' AS hash_argon2id,
    "senhaHash" <> 'senhaFicticia123' AS diferente_da_senha
FROM public."Usuario"
WHERE email = 'maria.issue17@example.com';
```

As duas verificações retornaram true.

A consulta demonstrou que o valor armazenado
possui o formato esperado do Argon2id e é
diferente da senha original.

### Validações realizadas

| Experimento | Resultado |
| --- | --- |
| Geração e verificação do hash | Aprovado |
| Cadastro válido | HTTP 201 |
| E-mail duplicado | HTTP 409 |
| Dados inválidos | HTTP 400 |
| Unicidade no PostgreSQL | Aprovado |
| Verificação do hash armazenado | Aprovado |
| Indisponibilidade do banco | HTTP 500 |
| Recuperação da conexão | HTTP 201 |
| JSON malformado | HTTP 400 |
| Duplicidade após normalização | HTTP 409 |
| Limpeza dos registros experimentais | Concluída |

### Debugging

Durante os experimentos, a tentativa de cadastro
duplicado retornou inicialmente HTTP 500.

Foi identificado o uso incorreto da classe
PrismaClientUnknownRequestError.

A correção utilizou PrismaClientKnownRequestError
para identificar adequadamente o erro P2002.

Também foram corrigidos os argumentos da função
criarResposta() na resposta de conflito.

Após as correções, o endpoint retornou HTTP 409
e a unicidade foi confirmada no PostgreSQL.

### Decisões técnicas

- Utilizar Argon2id para o hash de senhas.
- Separar a geração de hash da lógica da API.
- Reutilizar o Prisma Client existente.
- Validar os dados antes da persistência.
- Garantir a unicidade no próprio PostgreSQL.
- Retornar HTTP 201 somente após a persistência.
- Retornar HTTP 409 em conflitos de e-mail.
- Selecionar explicitamente os campos retornados.
- Não retornar senhas ou hashes.
- Não expor detalhes internos das exceções.
- Preservar o modelo de dados existente.

### Segurança e pendências

A instalação do Argon2 apresentou avisos do npm
relacionados à auditoria de dependências
e às permissões de scripts de instalação.

Foram reportadas cinco vulnerabilidades:

- Uma de gravidade baixa.
- Três de gravidade alta.
- Uma de gravidade crítica.

A investigação permanece pendente.

O projeto continua destinado ao aprendizado local.
Essas pendências deverão ser avaliadas antes de
qualquer utilização em produção.

### Conhecimentos desenvolvidos

- Hash de senhas.
- Criptografia versus hash.
- Codificação de dados.
- Salt.
- Argon2id.
- Custo computacional.
- Funções assíncronas.
- Importação e exportação de módulos.
- Operações CRUD.
- Prisma Client.
- Método create().
- Propriedades data e select.
- Persistência de dados.
- Restrições de unicidade.
- Tratamento de exceções.
- Operador instanceof.
- Erros conhecidos do Prisma.
- HTTP 201, 409 e 500.
- Segurança das respostas.
- Debugging.
- Recuperação após indisponibilidade.
- Testes de regressão.

### Limitações atuais

- O formulário ainda não está integrado à API.
- Não existe implementação de login.
- Não existe implementação de autenticação.
- Os testes ainda são predominantemente manuais.

### Próxima etapa

Issue #18 — Integrar o formulário com a API.

Utilizar fetch() para conectar o front-end
ao endpoint POST /api/usuarios, tratar
as respostas HTTP e concluir a integração
entre todas as camadas da aplicação.

## 22. Integração do formulário com a API — Issue #18

### Objetivo

Integrar o formulário de cadastro à API real,
permitindo que os dados fornecidos pelo usuário
sejam processados e persistidos no PostgreSQL.

Esta tarefa conclui a integração entre front-end,
back-end e banco de dados.

### Arquivo trabalhado

| Arquivo | Responsabilidade |
| --- | --- |
| components/CadastroForm.js | Captura, validação, envio dos dados e tratamento das respostas |

Os módulos de normalização, validação, hash de senha
e acesso ao banco foram reutilizados.

Não foram necessárias novas dependências,
alterações no modelo de dados ou migrations.

### Estado de envio

Foi implementado um novo estado para controlar
o processamento das requisições.

```javascript
const [enviando, setEnviando] = useState(false);
```

| Valor | Significado |
| --- | --- |
| false | Nenhum envio em andamento |
| true | Requisição em processamento |

Durante o envio, os campos e o botão de cadastro
permanecem desabilitados.

O botão apresenta a mensagem Cadastrando...
enquanto aguarda o resultado da operação.

### Função assíncrona

A função capturarDados() foi transformada
em uma função assíncrona.

```javascript
async function capturarDados(event)
```

Essa alteração permite utilizar await para
aguardar as operações assíncronas relacionadas
à comunicação HTTP.

### Integração utilizando Fetch API

```javascript
const resposta = await fetch("/api/usuarios", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(usuario)
});

const resultado = await resposta.json();
```

### Responsabilidades do fetch

| Elemento | Responsabilidade |
| --- | --- |
| fetch() | Realizar a requisição HTTP |
| method | Definir o método HTTP |
| headers | Definir os cabeçalhos |
| body | Transportar os dados |
| JSON.stringify() | Serializar o objeto JavaScript |
| await | Aguardar operações assíncronas |
| resposta.json() | Interpretar o corpo JSON |

### Serialização e desserialização

| Método | Transformação |
| --- | --- |
| JSON.stringify() | Objeto JavaScript para texto JSON |
| request.json() | Corpo JSON para valor JavaScript |
| Response.json() | Valor JavaScript para resposta HTTP |
| resposta.json() | Resposta JSON para valor JavaScript |

### Tratamento das respostas HTTP

A propriedade resposta.ok permite identificar
se o status HTTP está entre 200 e 299.

A propriedade resposta.status permite identificar
o código HTTP recebido.

| HTTP | Comportamento da interface |
| --- | --- |
| 201 | Exibir sucesso e limpar os campos |
| 400 | Exibir erros de validação |
| 409 | Exibir conflito de e-mail |
| 500 | Exibir mensagem genérica de falha |

O fetch não rejeita automaticamente sua Promise
ao receber respostas HTTP 400, 409 ou 500.

Essas respostas precisam ser tratadas
explicitamente pela aplicação.

### Tratamento de exceções

Foi utilizado o mecanismo try/catch/finally
para tratar as operações assíncronas.

| Bloco | Responsabilidade |
| --- | --- |
| try | Executar a comunicação HTTP |
| catch | Tratar exceções durante a operação |
| finally | Liberar o estado de envio |

```javascript
finally {
    setEnviando(false);
}
```

O formulário é liberado ao finalizar a tentativa,
inclusive quando ocorre uma falha ou retorno
antecipado dentro do try.

### Fluxo completo da aplicação

    Usuário
        |
        v
    Formulário de cadastro
        |
        v
    Estados do React
        |
        v
    capturarDados()
        |
        v
    Normalização dos dados
        |
        v
    Validação no front-end
        |
        v
    JSON.stringify()
        |
        v
    fetch()
        |
        v
    HTTP POST /api/usuarios
        |
        v
    route.js
        |
        v
    request.json()
        |
        v
    Normalização e validação no servidor
        |
        v
    gerarHashSenha()
        |
        v
    Argon2id
        |
        v
    prisma.usuario.create()
        |
        v
    PostgreSQL
        |
        v
    Registro persistido
        |
        v
    criarResposta()
        |
        v
    Response.json()
        |
        v
    HTTP 201 Created
        |
        v
    resposta.json()
        |
        v
    Atualização dos estados
        |
        v
    Mensagem de sucesso ao usuário

### Validação no front-end e back-end

A validação no front-end melhora a experiência
do usuário e evita requisições desnecessárias.

A validação no back-end protege as regras
da aplicação independentemente do cliente
que realizou a requisição.

A validação do navegador não substitui
a validação realizada pelo servidor.

### Primeiro cadastro ponta a ponta

O primeiro cadastro integrado foi realizado
diretamente pelo navegador.

O registro foi confirmado no PostgreSQL
utilizando o pgAdmin.

| Campo | Resultado |
| --- | --- |
| id | 8 |
| nome | Maria Souza |
| email | maria.issue18@example.com |
| Formato Argon2id | Confirmado |

A interface apresentou a mensagem de sucesso
e realizou a limpeza automática dos campos.

### Experimentos realizados

| Experimento | Resultado |
| --- | --- |
| Cadastro pelo navegador | Aprovado |
| Persistência no PostgreSQL | Aprovado |
| Verificação do hash armazenado | Aprovado |
| Mensagem de sucesso | Aprovado |
| Limpeza dos campos | Aprovado |
| Formulário inválido | Aprovado |
| E-mail duplicado | HTTP 409 |
| Duplicidade após normalização | HTTP 409 |
| Banco indisponível | HTTP 500 |
| Recuperação do banco | HTTP 201 |
| Falha de comunicação | Aprovado |
| Estado de carregamento | Aprovado |
| Bloqueio dos campos durante envio | Aprovado |

### Inspeção da comunicação HTTP

O Chrome DevTools permite investigar
as requisições realizadas pelo navegador.

| Aba | Responsabilidade |
| --- | --- |
| Headers | Método, URL, status e cabeçalhos |
| Payload | Dados enviados ao servidor |
| Preview | Visualização estruturada |
| Response | Corpo da resposta |
| Timing | Duração da comunicação |

### Segurança dos dados

A senha é enviada no corpo da requisição POST
e processada pelo back-end.

O hash é gerado antes da persistência.

A senha original não é armazenada no banco
e nem a senha ou seu hash são retornados pela API.

O projeto permanece destinado ao aprendizado local.

Uma futura utilização em produção deverá considerar
HTTPS, auditoria das dependências, limites de
requisições e demais medidas de segurança.

### Decisões técnicas

- Reutilizar a API existente.
- Preservar a arquitetura da aplicação.
- Utilizar a Fetch API nativa.
- Preservar a validação no front-end e back-end.
- Controlar o estado de envio.
- Desabilitar os campos durante o processamento.
- Tratar respostas HTTP explicitamente.
- Utilizar finally para liberar o formulário.
- Limpar os campos somente após o sucesso.
- Preservar os dados para correção em caso de erro.
- Não alterar o modelo de dados existente.

### Conhecimentos desenvolvidos

- Fetch API.
- Requisições HTTP pelo navegador.
- JSON.stringify().
- Serialização e desserialização.
- Promises.
- Async e await.
- Response.
- Response.ok.
- Response.status.
- Interpretação de respostas JSON.
- Operador nullish coalescing.
- Try, catch e finally.
- Estados de carregamento.
- Eventos do formulário.
- Tratamento de erros HTTP.
- Falhas de comunicação.
- Chrome DevTools.
- Integração ponta a ponta.
- Arquitetura Full-Stack.

### Encerramento da Milestone 5

Com esta implementação, a aplicação consegue
realizar o fluxo completo de cadastro:

- Receber informações do usuário.
- Normalizar e validar os dados.
- Enviar uma requisição HTTP.
- Processar a requisição no servidor.
- Gerar o hash da senha.
- Persistir os dados no PostgreSQL.
- Retornar uma resposta HTTP.
- Apresentar o resultado ao usuário.

A aplicação está funcional dentro do escopo
de cadastro definido para o laboratório.

### Limitações atuais

- Ausência de sistema de login.
- Ausência de autenticação e autorização.
- Testes predominantemente manuais.
- Auditoria de dependências pendente.
- Integração contínua ainda não implementada.

### Próxima etapa

Consolidar o conhecimento desenvolvido durante
as primeiras cinco Milestones, estudando a jornada
completa dos dados através da aplicação.

Posteriormente, iniciar a Milestone 6,
dedicada aos testes automatizados unitários.