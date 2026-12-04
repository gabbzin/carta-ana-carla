# Carta digital (React + Vite)

Todo o texto está em **`src/content.ts`**. É só editar ali.

## Rodar

```fish
npm install
npm run dev      # http://localhost:5173 (e na rede local, pra testar no celular)
```

## Publicar na Vercel

```fish
npm run build    # confere se compila
npx vercel --prod
```

Na Vercel o framework é detectado sozinho (Vite). Dê um nome meio difícil de adivinhar ao
projeto (ex.: `carta-ana-xxxx`); a página já tem `noindex` pra não aparecer no Google.

## Estrutura

- `src/content.ts`: textos, versículos, cartinhas (emoji + blocos de parágrafo/versículo)
- `src/components/Envelope.tsx`: envelope que abre
- `src/components/EasterEgg.tsx`: ovo que racha em 3 toques
- `src/components/Art.tsx`: ilustrações SVG (gatinho, nuvens, ovo)
- `src/styles.css`: visual
