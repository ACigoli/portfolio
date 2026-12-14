# Portfólio — Alexsandro Cigoli

Site pessoal em **React + TypeScript + Vite**, publicado no Cloudflare (Workers com arquivos estáticos): https://portfolio.cigoli.workers.dev

## Rodar localmente

```bash
npm install
npm run dev
```

## Editar conteúdo

Todos os textos, experiências e projetos ficam em [`src/data/dados.tsx`](src/data/dados.tsx).
Imagens em `src/assets/`; o currículo em `public/Curriculo_Alexsandro_Cigoli.pdf`.

## Publicação

Cada push na branch `main` dispara o build automático no Cloudflare
(`npm run build` → `npx wrangler deploy`), conforme [`wrangler.jsonc`](wrangler.jsonc).

Publicar manualmente: `npm run deploy`.
