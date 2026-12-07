# AGENTS.md

Template básico com Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 e React Hook Form 7.

## Como rodar

Requer Node.js 20+ e npm.

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento em http://localhost:3000
npm run lint    # ESLint
npm run build   # build de produção (também checa os tipos)
npm start       # serve o build de produção
```

## Estrutura

- `src/app/`: rotas do App Router (`layout.tsx`, `page.tsx`, `globals.css`).
- `src/components/`: componentes reutilizáveis (ex.: `SignupForm.tsx`).
- `public/`: arquivos estáticos.

## Regras básicas

- Use TypeScript em todo o código; evite `any`.
- Importe com o alias `@/` (aponta para `src/`), não com caminhos relativos longos.
- Componentes são Server Components por padrão; adicione `"use client"` só quando houver estado, efeitos ou eventos (todo formulário com React Hook Form precisa).
- Estilize com classes utilitárias do Tailwind; não crie CSS avulso sem necessidade.
- Formulários usam React Hook Form: `register` com regras de validação, erros via `formState.errors`, envio via `handleSubmit`.
- Todo campo tem `<label>` associado e mensagem de erro visível.
- Textos da interface em português (pt-BR).
- Use npm (não yarn/pnpm) e não adicione dependências sem necessidade.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run build`.

## Documentação

- Next.js, App Router: https://nextjs.org/docs/app
- React Hook Form: https://react-hook-form.com/docs
- React Hook Form, `useForm`: https://react-hook-form.com/docs/useform
- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev/reference/react

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
