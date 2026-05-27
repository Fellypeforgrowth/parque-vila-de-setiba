# Parque Vila de Setiba — Landing Page

Landing page de captura para o lançamento **Parque Vila de Setiba**, em Morada de Laranjeiras (Serra/ES). Um produto Roseno Imóveis.

Site **100% estático** (HTML/CSS/JS, sem build step). Pode ser servido por qualquer hospedagem estática.

---

## Quick deploy

### Opção 1 — Vercel (recomendado)
```bash
git init && git add . && git commit -m "init: parque-vila-de-setiba LP"
gh repo create parque-vila-de-setiba --public --source=. --remote=origin --push
vercel --prod
```
O `vercel.json` já está configurado (cache headers, security headers).

### Opção 2 — Netlify
```bash
netlify deploy --prod --dir=.
```
O `netlify.toml` já está configurado.

### Opção 3 — Qualquer servidor estático
Subir todos os arquivos para a raiz do servidor:
```bash
rsync -avz --delete ./ user@host:/var/www/parque-vila-de-setiba/
```

---

## Antes de subir — checklist de configuração

Abra `js/main.js` e edite o objeto `CFG` no topo:

```js
const CFG = {
  groupLink:  'https://chat.whatsapp.com/<id-do-grupo-vip>',  // grupo VIP do Vila de Setiba
  whatsapp:   '5527999999999',                                 // número do corretor (sem máscara, com DDI)
  webhookUrl: 'https://n8n.example.com/webhook/<id>',          // webhook n8n do funil
  pixelId:    '0000000000000000',                              // Meta Pixel ID
};
```

E em `index.html`:
- `<title>` e `<meta description>` já estão preenchidos para SEO em PT-BR
- Endereço no rodapé (`<address>`) e CRECI (rodapé bottom)
- Domínio em `og:url` (não está setado — preencher quando souber a URL final)

---

## Meta Pixel (opcional)

Para instalar o pixel, adicione antes do `</head>` em `index.html`:

```html
<script>
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '<PIXEL_ID>');
  fbq('track', 'PageView');
</script>
```

O evento `Lead` é disparado automaticamente no submit do form (com `eventID` único para deduplicação com a Conversions API).

---

## Estrutura

```
parque-vila-de-setiba/
├── index.html              ← página principal (8 blocos)
├── css/
│   └── styles.css          ← design system completo (Montserrat + verde Roseno)
├── js/
│   └── main.js             ← interatividade, máscara, submit do form
├── images/
│   └── hero-aerial.jpeg    ← foto aérea do empreendimento (hero full-bleed)
│
├── favicon.svg             ← favicons em todos os tamanhos
├── favicon.png
├── favicon-16x16.png
├── favicon-32x32.png
├── favicon-96x96.png
├── apple-touch-icon.png
├── icon-192.png
├── icon-512.png
├── site.webmanifest
│
├── robots.txt
├── sitemap.xml
├── vercel.json             ← config Vercel (cache + security headers)
├── netlify.toml            ← config Netlify
├── .gitignore
└── README.md
```

---

## Assets pendentes (substituir antes de campanhar pesado)

A página está funcional, mas alguns pontos usam **placeholders monospace** que devem ser trocados por mídia real:

| Bloco | Placeholder | O que substituir |
|---|---|---|
| Localização | `placeholder de vídeo drone` | `<video>` MP4 do drone — trajeto stand → praia de Setiba. Substituir o `<div class="local__placeholder">` por `<video autoplay muted loop playsinline poster="...">` |
| Lazer · Piscina | striped placeholder | Render da piscina (mínimo 1000×1200px) |
| Lazer · Churrasqueira | striped placeholder | Render da churrasqueira coberta |
| Lazer · Pet | striped placeholder | Render do pet place |
| Lazer · Playground | striped placeholder | Render do playground |

Quando tiver as imagens, salvar em `images/` e trocar a `<div class="placeholder">` por `<img src="..." alt="...">` em cada `.lazer__cell` no `index.html`.

---

## Blocos da página

1. **Hero** — full-bleed da foto aérea + título + CTA Grupo VIP / Análise de crédito
2. **Prova social** — contador animado de famílias atendidas
3. **Localização** — vídeo drone + lista de proximidades (praia, escolas, mercados)
4. **Tipologias** — 4 plantas (2Q, 2Q Suíte destaque, 3Q, Garden)
5. **Lazer** — grid editorial 2 colunas com piscina dominante
6. **Financiamento** — 3 passos (cadastro VIP → análise → assinatura)
7. **Formulário CPA** — captura com glassmorphism, dispara Lead + webhook
8. **Footer CTA** — escassez final + CTA Grupo VIP

CTAs ao longo da página seguem dois padrões:
- **"Entrar no grupo VIP"** — botão primário (verde)
- **"Análise de crédito antecipada"** — ghost / outline secundário

---

## Tech notes

- **Sem dependências de build** — abrir `index.html` direto no navegador funciona
- **Fonte**: Montserrat via Google Fonts (preconnect já configurado)
- **Animações**: respeitam `prefers-reduced-motion`
- **Acessibilidade**: hierarquia semântica, alt texts, focus visible, contrast OK
- **Performance**: imagens estáticas, JS único < 6KB, CSS único, sem framework
- **SEO**: meta tags PT-BR, og:tags, sitemap, robots

---

## Roseno Imóveis — padrão de LPs

Esta página segue o **padrão de LPs Roseno** (mesmo design system de [Vista dos Colibris](https://vistadoscolibrismorar.com.br)): paleta verde Roseno, tipografia Montserrat, 8 blocos na mesma ordem, mesmo fluxo de captura via n8n + Pixel + WhatsApp.
