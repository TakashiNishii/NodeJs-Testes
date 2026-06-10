# NodeJs Testes

Repositório de estudos com exercícios práticos de testes em Node.js.

Este projeto reúne 3 frentes principais:

- folha de pagamento (CommonJS + Jest)
- carrinho de compras (ESM + Jest)
- API de livraria (Express + SQLite + testes de rota/modelo)

## Estrutura

```text
.
├── index.js                          # Funções de folha de pagamento
├── test/
│   └── folhaDePagamento.test.js
├── carrinho/
│   ├── carrinho.js
│   ├── item.js
│   └── test/
└── 2495_node_testes-aula-4-pre/
    ├── server.js
    ├── populate.sql
    ├── src/
    └── test/
```

## Requisitos

- Node.js 16+
- npm 8+

## 1) Projeto raiz - Folha de Pagamento

Funções em `index.js`:

- `somaHorasExtras(salario, valorHorasExtras)`
- `calculaDescontos(salario, descontos)`

### Instalação

```bash
npm install
```

### Testes

```bash
npm test
npm run test:watch
npm run test:coverage
```

## 2) Projeto carrinho

Implementação de `Carrinho` e `Item` com validação de compra finalizada e cálculo de total.

### Instalação

```bash
cd carrinho
npm install
```

### Testes

```bash
npm test
npm run test:watch
npm run test:coverage
```

## 3) API Livraria

API REST com Express, Knex e SQLite.

### Instalação

```bash
cd 2495_node_testes-aula-4-pre
npm install
```

### Rodar API

```bash
npm run dev
```

Servidor esperado em:

- `http://localhost:3000`

### Testes da API

```bash
npm test
```

### Endpoints principais

- `GET /`
- `GET /livros`
- `GET /livros/:id`
- `POST /livros`
- `PUT /livros/:id`
- `DELETE /livros/:id`
- `GET /autores`
- `GET /autores/:id`
- `GET /autores/:id/livros`
- `GET /editoras`
- `GET /editoras/:id`
- `GET /editoras/:id/livros`

## Banco de dados

O script `populate.sql` na pasta da API contém criação de tabelas e dados iniciais para:

- autores
- editoras
- livros

## .gitignore

O repositório já está configurado para ignorar arquivos gerados e sensíveis, como:

- `node_modules/`
- `coverage/`
- arquivos `.env*`
- logs e caches

## Objetivo

Praticar:

- TDD e testes automatizados com Jest
- organização de código em módulos
- testes de rotas e modelos
- integração com SQLite em API Node.js
