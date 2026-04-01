# Clone do Notion com Next.js + Prisma + Colaboracao em Tempo Real

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?style=for-the-badge&logo=socket.io)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## Sobre o Projeto

Um clone funcional do Notion construido do zero, com editor de blocos interativo, paginas hierarquicas, colaboracao em tempo real via WebSockets, autenticacao completa e deploy profissional.

### Funcionalidades

- **Editor de Blocos Rico** — Texto, headings, listas, codigo, imagens com drag-and-drop
- **Paginas Hierarquicas** — Sidebar com arvore de paginas expansivel e reorganizavel
- **Colaboracao em Tempo Real** — Edicao simultanea com cursores de outros usuarios via Socket.io
- **Autenticacao OAuth** — Login com Google e GitHub via NextAuth.js
- **Busca Global** — Busca full-text em paginas e blocos com CMD+K
- **Lixeira e Restauracao** — Soft delete com opcao de restaurar paginas
- **Compartilhamento** — Links publicos/privados com niveis de permissao
- **Modo Escuro** — Toggle de tema com deteccao de preferencia do sistema
- **Atalhos de Teclado** — Produtividade com shortcuts como no Notion original

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Estilizacao | Tailwind CSS 3, CSS Variables (temas) |
| Backend | Next.js API Routes, Socket.io Server |
| ORM | Prisma 5 |
| Banco de Dados | PostgreSQL 15 |
| Autenticacao | NextAuth.js (Google, GitHub OAuth) |
| Real-time | Socket.io |
| Drag & Drop | @dnd-kit |
| Deploy | Docker, Vercel, Neon PostgreSQL |

## Pre-requisitos

- Node.js 18+ e npm/yarn
- PostgreSQL 15+
- Git
- Conta Google/GitHub (para OAuth)

## Instalacao

### 1. Clone o repositorio

```bash
git clone https://github.com/seu-usuario/clone-notion-nextjs-prisma.git
cd clone-notion-nextjs-prisma
```

### 2. Instale as dependencias do frontend

```bash
cd frontend
npm install
```

### 3. Configure as variaveis de ambiente

```bash
cp .env.example .env
```

Edite o `.env` com suas credenciais (veja secao Variaveis de Ambiente).

### 4. Configure o banco de dados

```bash
# Crie o banco PostgreSQL
psql -U postgres -c "CREATE DATABASE notion_clone;"

# Execute as migrations
npx prisma migrate dev

# (Opcional) Popule com dados iniciais
npx prisma db seed
```

### 5. Execute o projeto

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## Variaveis de Ambiente

| Variavel | Descricao | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL de conexao PostgreSQL | `postgresql://user:pass@localhost:5432/notion_clone` |
| `NEXTAUTH_URL` | URL base da aplicacao | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Chave secreta para NextAuth | Gere com `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | Client ID do Google OAuth | Obtenha no Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | Client Secret do Google OAuth | Obtenha no Google Cloud Console |
| `GITHUB_CLIENT_ID` | Client ID do GitHub OAuth | Obtenha em GitHub Developer Settings |
| `GITHUB_CLIENT_SECRET` | Client Secret do GitHub OAuth | Obtenha em GitHub Developer Settings |

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── app/                    # App Router (Next.js 14)
│   │   ├── (auth)/             # Rotas de autenticacao
│   │   ├── (main)/             # Rotas autenticadas (com sidebar)
│   │   └── api/                # API Routes
│   ├── components/
│   │   ├── ui/                 # Componentes base
│   │   ├── editor/             # Editor de blocos
│   │   ├── sidebar/            # Sidebar e navegacao
│   │   └── shared/             # Componentes compartilhados
│   ├── hooks/                  # Custom hooks
│   ├── lib/                    # Utilitarios e configuracoes
│   ├── types/                  # Definicoes TypeScript
│   └── styles/                 # Estilos adicionais
├── prisma/
│   ├── schema.prisma           # Schema do banco
│   ├── migrations/             # Migrations
│   └── seed.ts                 # Seed data
├── .env.example
├── package.json
└── tsconfig.json
```

## Scripts Disponiveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de producao
npm run start        # Inicia servidor de producao
npm run lint         # Verifica problemas com ESLint
npx prisma studio    # Interface visual do banco de dados
npx prisma migrate dev  # Executa migrations pendentes
```

## Deploy

### Docker

```bash
docker-compose up -d
```

### Vercel + Neon

1. Crie um banco PostgreSQL no [Neon](https://neon.tech)
2. Faca deploy na [Vercel](https://vercel.com)
3. Configure as variaveis de ambiente no painel da Vercel

## Curso Completo

Este projeto faz parte do curso **Clone do Notion com Next.js + Prisma + Colaboracao em Tempo Real** da DestinoDev.

Acesse o curso completo: [https://destinodev.com/cursos/clone-notion-nextjs-prisma](https://destinodev.com/cursos/clone-notion-nextjs-prisma)

## Licenca

Este projeto e parte do material didatico da DestinoDev. Uso pessoal e para portfolio e permitido.
