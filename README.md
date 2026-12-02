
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
- Git e GitHub
- Visual Studio Code

### Tecnologias planejadas

- PostgreSQL
- Docker
- Vitest
- GitHub Actions

As tecnologias serão introduzidas progressivamente,
conforme a evolução do projeto.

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
- [ ] Construir a API de cadastro.
- [x] Configurar o banco de dados.
- [ ] Implementar a persistência dos dados.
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