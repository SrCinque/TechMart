# TechMart Catalog — Avaliação Técnica

> Aplicação de catálogo de produtos desenvolvida como parte do processo seletivo para Analista de Sistemas.

🔗 **Deploy:** [tech-mart-sand.vercel.app](https://tech-mart-sand.vercel.app/)
📁 **Repositório:** [github.com/SrCinque/TechMart](https://github.com/SrCinque/TechMart)

---

## Sobre o Projeto

Catálogo de produtos com:

- **Listagem** de produtos em cards, com estados de carregamento, erro (com botão "Tentar novamente") e lista vazia.
- **Busca em tempo real** por nome ou categoria: o resultado atualiza enquanto o usuário digita, sem diferenciar maiúsculas nem acentos (`perifericos` encontra "Periféricos").
- **Página de detalhe** de cada produto.
- **API REST versionada** (`/api/v1`) servindo os dados de `data/products.json`, com erros padronizados (400 e 404).

---

## Tecnologias Utilizadas

- [Next.js 14](https://nextjs.org/) — App Router
- React 18 + TypeScript
- CSS Modules (co-locados com cada componente/página)
- [Jest](https://jestjs.io/) — testes de integração da API
- ESLint + Prettier, com Husky e lint-staged no pre-commit
- GitHub Actions — roda os testes a cada push na `main`

---

## Pré-requisitos

- Node.js 18.17 ou superior (o CI usa Node 20)
- npm 9+

---

## Rodando Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/SrCinque/TechMart.git
cd TechMart

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts disponíveis

| Comando                | O que faz                                               |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento em `localhost:3000`         |
| `npm run build`        | Build de produção                                       |
| `npm run start`        | Sobe o build de produção                                |
| `npm test`             | Sobe o servidor e roda todos os testes uma vez          |
| `npm run test:watch`   | Roda os testes em modo watch (precisa do `npm run dev`) |
| `npm run lint`         | Verifica o código com ESLint                            |
| `npm run format`       | Formata o código com Prettier                           |
| `npm run format:check` | Verifica a formatação sem alterar arquivos              |

---

## API

| Método | URL                             | Descrição                                  |
| ------ | ------------------------------- | ------------------------------------------ |
| GET    | `/api/v1/products`              | Lista todos os produtos                    |
| GET    | `/api/v1/products?search=termo` | Busca produtos pelo nome ou pela categoria |
| GET    | `/api/v1/products/:id`          | Retorna um produto pelo ID                 |

### Busca (`?search=`)

- Procura o termo em qualquer parte do **nome** ou da **categoria**, sem diferenciar maiúsculas nem acentos.
- Termo vazio (ou só espaços) devolve todos os produtos.
- Nenhum resultado devolve `404` (`NotFoundError`); o front-end mostra "Nenhum produto encontrado".
- Termo com mais de 100 caracteres devolve `400`.

```bash
curl "http://localhost:3000/api/v1/products?search=gamer"
# { "products": [ { "id": 2, "name": "Notebook Gamer ProX 17", ... }, { "id": 8, "name": "Mouse Gamer Precision X", ... } ] }
```

### Erros

Falhas tratadas devolvem o status correspondente e um corpo neste formato:

```json
{
  "error": "Produto não encontrado.",
  "name": "NotFoundError",
  "action": "Ajuste os parâmetros de pesquisa e tente novamente.",
  "statusCode": 404
}
```

| Status | Quando                                                          |
| ------ | --------------------------------------------------------------- |
| 400    | ID inválido ou termo de busca com mais de 100 caracteres        |
| 404    | Produto não encontrado (por ID ou pela busca) ou catálogo vazio |
| 500    | Erro inesperado no servidor                                     |

---

## Testes

Os testes são de **integração**: fazem requisições HTTP reais para a API rodando em `localhost:3000`.

```bash
npm test
```

O `npm test` sobe o `next dev`, espera o servidor responder, roda o Jest e encerra o servidor no final.

> ⚠️ Antes de rodar `npm test`, pare qualquer `npm run dev` que esteja aberto. Os testes sempre chamam a porta 3000; se ela estiver ocupada, o servidor dos testes sobe em outra porta e os testes podem falhar por timeout.

Para rodar os testes enquanto desenvolve, com o `npm run dev` aberto em outro terminal:

```bash
npm run test:watch
```

Para apontar os testes para outro endereço, use a variável `TEST_BASE_URL`:

```bash
TEST_BASE_URL=http://localhost:3001 npx jest --runInBand
```

### O que é testado

| Arquivo                                              | Cobre                                                                                           |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `tests/integration/api/v1/products/get.test.js`      | Listagem completa e busca com `?search=` (caminho feliz e triste com 404)                       |
| `tests/integration/api/v1/products/search.test.js`   | Busca por nome, por categoria sem acentos, termo vazio, sem resultado (404) e termo longo (400) |
| `tests/integration/api/v1/products/[id]/get.test.js` | Produto encontrado (200), inexistente (404) e ID inválido (400)                                 |

Os testes também rodam no GitHub Actions a cada push na `main` (`.github/workflows/ci.yml`).

---

## Deploy na Vercel

```bash
# Teste o build antes de fazer deploy
npm run build
npm run start
```

Para fazer o deploy:

1. Suba o código no GitHub
2. Importe o repositório em [vercel.com](https://vercel.com)
3. Clique em **Deploy** — a Vercel detecta Next.js automaticamente

---

## Estrutura do Projeto

```
TechMart/
├── app/
│   ├── layout.tsx                    # Layout raiz (header + footer)
│   ├── page.tsx                      # Listagem de produtos + campo de busca
│   ├── page.module.css               # Estilos da listagem
│   ├── globals.css                   # Estilos globais (reset, header, footer)
│   ├── products/
│   │   └── [id]/
│   │       ├── page.tsx              # Detalhe do produto
│   │       └── page.module.css       # Estilos do detalhe
│   └── api/
│       └── v1/
│           └── products/
│               ├── route.js          # GET /api/v1/products (com ?search=)
│               └── [id]/
│                   └── route.js      # GET /api/v1/products/:id
├── components/
│   ├── ProductCard/                  # Card para a listagem
│   └── ProductDetail/                # Detalhe completo do produto
├── hooks/
│   ├── useProducts.ts                # Estado da listagem e busca (com debounce)
│   └── useProduct.ts                 # Estado do detalhe
├── services/
│   └── products.ts                   # Chamadas HTTP do front-end para a API
├── models/
│   └── products.js                   # Regras de negócio: listar, buscar e achar por ID
├── infra/
│   ├── errors.js                     # NotFoundError e ValidationError
│   └── handler.js                    # Converte erros em respostas HTTP
├── types/
│   └── product.ts                    # Tipos compartilhados do front-end
├── utils/
│   └── format.ts                     # Formatação (preço etc.)
├── data/
│   └── products.json                 # Dados mock fornecidos
├── tests/
│   ├── orchestrator.js               # Espera o servidor subir antes dos testes
│   └── integration/                  # Testes de integração da API
├── jest.config.js
└── README.md
```

---

## Decisões Técnicas

- **Camadas separadas:** no back-end, a rota só lê a requisição e chama o `model`, onde ficam as regras. No front-end, o `service` faz o fetch, o `hook` guarda o estado e a página só renderiza.
- **Estratégia de fetch:** client-side, com `useEffect` dentro de hooks próprios (`useProducts`, `useProduct`). Cada requisição usa `AbortController`, então uma resposta antiga nunca sobrescreve uma mais nova.
- **Busca em tempo real:** o hook espera 300 ms sem digitação antes de chamar a API (debounce), evitando uma requisição por tecla.
- **Busca no servidor:** o filtro fica na API (`?search=`), e não no navegador, para continuar funcionando se os dados passarem a vir de um banco.
- **Erros padronizados:** `NotFoundError` e `ValidationError` carregam o status HTTP, e o `withErrorHandler` transforma qualquer erro em uma resposta JSON consistente.
- **Algo que faria diferente** com mais tempo: _preencha aqui_
