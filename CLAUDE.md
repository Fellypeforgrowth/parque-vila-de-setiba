# Instruções para o Claude Code

Você está recebendo o pacote final da landing page do **Parque Vila de Setiba**. A página já está pronta — sua única tarefa é **subir num repositório novo e hospedar**.

## O que fazer

1. **Criar repositório GitHub novo** chamado `parque-vila-de-setiba` (público), com a pasta atual como conteúdo:
   ```bash
   git init
   git add .
   git commit -m "init: landing parque vila de setiba"
   gh repo create parque-vila-de-setiba --public --source=. --remote=origin --push
   ```

2. **Deploy no Vercel** (ou Netlify se o usuário preferir):
   ```bash
   vercel --prod
   ```
   O `vercel.json` na raiz já tem cache headers e security headers configurados. NÃO precisa de build step, é site estático.

3. **Retornar pro usuário**: URL do repositório no GitHub + URL do site no Vercel.

## O que NÃO fazer

- ❌ Não reescrever o HTML em React/Next/Vue. É site estático puro, intencionalmente.
- ❌ Não adicionar build tools (webpack, vite, etc).
- ❌ Não mexer no design, copy, paleta de cores ou estrutura — está aprovado.
- ❌ Não substituir os placeholders monospace (vídeo drone, fotos de lazer) — o usuário vai fornecer essas mídias depois.

## O que conferir antes de subir

Em `js/main.js`, o objeto `CFG` no topo do arquivo tem valores **placeholder** que precisam ser preenchidos. Se o usuário não tiver fornecido os valores reais:
- **Avise** que esses valores estão como placeholder
- **Suba mesmo assim** — a página funciona, só não dispara o webhook nem o pixel corretamente
- **Não invente valores reais** (link do grupo, número de WhatsApp, etc.)

```js
const CFG = {
  groupLink:  '...',  // ← grupo VIP WhatsApp
  whatsapp:   '...',  // ← número do corretor
  webhookUrl: '...',  // ← n8n webhook
  pixelId:    '...',  // ← Meta Pixel ID
};
```

## Estrutura — visão rápida

```
parque-vila-de-setiba/
├── index.html              ← root da página
├── css/styles.css          ← design system Roseno (não tocar)
├── js/main.js              ← lógica + CFG (placeholder values)
├── images/hero-aerial.jpeg ← foto aérea do empreendimento
├── favicon.* / icon-*.png  ← favicons já gerados
├── site.webmanifest
├── robots.txt / sitemap.xml
├── vercel.json             ← config deploy Vercel
├── netlify.toml            ← config deploy Netlify
└── README.md               ← doc completa
```

A página é 100% estática, abre direto no browser (`open index.html`). Não tem dependência de servidor para funcionar — só o webhook do form precisa de backend (n8n externo).
