# Golden Raspberry Awards API

API RESTful para consulta de dados estatísticos dos Piores Filmes do Golden Raspberry Awards.

Ao iniciar, a aplicação lê o arquivo `resources/movielist.csv` e popula um banco de dados em memória.

## Arquitetura

O código é organizado por módulo em camadas (`domain`, `application`, `infrastructure`, `presentation`), isolando a regra de negócio de frameworks e detalhes de persistência.

## Stack

- NestJS
- TypeORM
- csv-parse
- Jest + Supertest para os testes de integração
- @nestjs/terminus para o endpoint de health check

## Pré-requisitos

- Node.js 20 LTS ou superior
- Yarn

## Instalação

```bash
yarn install
```

## Como rodar

```bash
yarn start:dev
```

A aplicação sobe em `http://localhost:3000`. O CSV em `resources/movielist.csv` é lido e
carregado no banco em memória automaticamente no boot (`OnApplicationBootstrap`).

Para usar um CSV diferente, defina a variável de ambiente `MOVIELIST_CSV_PATH` com o caminho absoluto do arquivo antes de subir a aplicação.

Documentação: `http://localhost:3000/docs`.

## Como rodar os testes de integração

```bash
yarn test:e2e
```

Os testes sobem a aplicação completa, com o csv de test carregado, e validam, via Supertest, que os dados retornados pela API batem com os dados fornecidos no `Movielist.csv`


## Endpoints

| Método | Rota                                          | Descrição                                                       |
| ------ | --------------------------------------------- | ---------------------------------------------------------------- |
| GET    | `/movies/producers-win-intervals`  | Produtores com menor e maior intervalo entre prêmios consecutivos  |
| GET    | `/health`                                     | Health check da aplicação            |

### Exemplo de resposta — `/movies/producers-win-intervals`

```json
{
  "min": [
    {
      "producer": "Joel Silver",
      "interval": 1,
      "previousWin": 1990,
      "followingWin": 1991
    }
  ],
  "max": [
    {
      "producer": "Matthew Vaughn",
      "interval": 13,
      "previousWin": 2002,
      "followingWin": 2015
    }
  ]
}
```


## Decisões de arquitetura

- **Hexagonal por módulo**: `movies` é dividido em `domain` (modelo de dados puro, porta
  `MovieRepository`, regras de negócio),
  `application` (use cases finos, só orquestram porta + domínio), `infrastructure` (implementação
  concreta com TypeORM) e `presentation` (controller + DTOs HTTP). `movies.module.ts` é o único
  lugar onde a porta é ligada à implementação concreta.
- **`movie-import` depende só da porta**, não de TypeORM/`MovieOrmEntity`. Ele lê o CSV, monta
  objetos de domínio e chama `MovieRepository.insertMany(...)`. Trocar a fonte de dados no futuro (API, outro banco) não exige tocar em domínio ou
  aplicação, só escrever um novo adapter.
- **`producer-parser` fica em `movies/domain`**, não em `movie-import`: normalizar o texto de
  produtores é regra de negócio (como o dado é interpretado), não detalhe de como ele chegou.
- **Nível 2 de maturidade de Richardson**: recursos como substantivos, verbos HTTP corretos e códigos de status apropriados, sem HATEOAS.
- **Banco em memória via `better-sqlite3`**, recriado do zero a cada execução
  nenhum SGBD instalado separadamente.
- **`synchronize: true` em vez de migrações**: adequado aqui pela conveniência de ser um teste. Em uma versão de produção, o correto seria usar um banco persistente com `synchronize: false` e migrações versionadas do TypeORM: um
  `DataSource` dedicado para a CLI, scripts `migration:generate`/`migration:run` no
  `package.json`, e cada alteração de entidade gerando um arquivo de migração revisável e
  versionado no git, aplicado via CI/CD.
- **Health check via `@nestjs/terminus`** (`GET /health`), verificando a conectividade com o banco.
- **Logging estruturado via `Logger` padrão do Nest**, correlacionando requisições através do `correlation-id` propagado pelo middleware (`x-correlation-id`), facilitando rastrear uma requisição específica nos logs.
