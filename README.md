# Portfólio — Alexsandro Cigoli

**No ar:** https://portfolio-cigoli.pages.dev

## O problema

A maior parte do que desenvolvo é privada: sistemas feitos para clientes, como um escritório de advocacia e assistências técnicas, e produtos próprios, como o LifeEleva. Quem avalia meu trabalho não consegue abrir esse código, e uma lista de tecnologias não mostra o que cada sistema resolve.

## A solução

Um site que apresenta cada projeto na ordem em que alguém de fora precisa entender:

1. **O problema** que o projeto resolve, em uma frase.
2. **A solução**: o que o sistema faz e como foi construído.
3. **As tecnologias** usadas.
4. **Prints reais** das telas. Quando o sistema é de um cliente, as telas mostram só dados fictícios.

O site também reúne experiência, formação, currículo em PDF e um formulário de contato que envia e-mail de verdade.

## Como rodar

Requer **Node.js 22** ou mais novo.

```bash
npm install
npm run dev       # servidor local em http://localhost:5173
```

Outros comandos:

```bash
npm run build     # checa os tipos e gera o site em dist/
npm run preview   # serve o dist/ para conferir o build
npm run lint      # oxlint
```

## Como está organizado

| Onde | O que tem |
| :--- | :--- |
| [`src/data/dados.tsx`](src/data/dados.tsx) | Todo o conteúdo: textos, experiências e projetos (problema, solução, tecnologias, links e prints) |
| `src/components/` | Seções do site, o carrossel de projetos e o modal de cada projeto |
| `src/hooks/` | Animações de entrada, efeito de inclinação dos cards, texto digitado e seção ativa no menu |
| `src/lib/contato.ts` | Envio do formulário pelo FormSubmit, com o app de e-mail como plano B |
| `src/assets/previews/` | Prints dos projetos, em 1200×800 |
| `public/` | Currículo em PDF e favicon |

Para adicionar um projeto, crie um item em `projetos` dentro de `dados.tsx`. O primeiro print da lista vira a capa do card.

## Tecnologias

React 19, TypeScript, Vite e CSS puro, sem biblioteca de UI. O modal abre com View Transitions, e as animações respeitam `prefers-reduced-motion`.

## Publicação

O site fica no Cloudflare Pages. Cada push na branch `main` gera o build (`npm run build`) e publica o `dist/`. Outras branches ganham uma prévia com endereço próprio.

Para publicar manualmente: `npm run deploy`.
