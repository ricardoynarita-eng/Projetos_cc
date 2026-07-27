# PetLar 🐾

Landing page para um pet shop/clínica veterinária, apresentando serviços de banho e tosa, consultas veterinárias, hospedagem e loja de produtos para pets.

Este repositório contém dois itens sem relação entre si:

- **`index.html`** — um arquivo HTML estático isolado, não conectado à aplicação Next.js.
- **A aplicação PetLar** (App Router) — o projeto principal, em `src/app/`.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/postcss`)
- [ESLint 9](https://eslint.org) (flat config)
- Fonte [Geist](https://vercel.com/font) via `next/font`

## Estrutura

- `src/app/layout.tsx` — layout raiz, metadata e fontes.
- `src/app/page.tsx` — página principal (hero, serviços, diferenciais, depoimento, CTA de contato).
- `src/app/globals.css` — estilos globais e tokens do Tailwind.
- Alias de import `@/*` aponta para `src/*` (ver `tsconfig.json`).

## Getting Started

Instale as dependências e rode o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

## Comandos

- `npm run dev` — inicia o servidor de desenvolvimento (Turbopack).
- `npm run build` — build de produção.
- `npm run start` — roda o build de produção.
- `npm run lint` — executa o ESLint.

Não há suíte de testes configurada.

## Deploy

A forma mais simples de fazer deploy é usando a [Vercel](https://vercel.com/new), criadora do Next.js. Veja a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.
