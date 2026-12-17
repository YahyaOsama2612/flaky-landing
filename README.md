# Flaky — landing page (React + Vite)

Bilingual (Arabic / English) landing page for **Flaky** with menu, Share Box, "Pick for me" slot reel, branches and order buttons that open Flaky's Keeto ordering page.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # local dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the built dist/ locally
```

Upload the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, cPanel…).

Open the page in English with `?lang=en` (e.g. `https://yoursite.com/?lang=en`). The visitor's choice is remembered.

## Where to edit

| What | File |
|---|---|
| Order link, phones, branches, social links, logo | `src/data/site.js` |
| Menu items, prices, photos, categories | `src/data/menu.js` |
| All Arabic / English text | `src/i18n/copy.js` |
| Section order | `src/App.jsx` |
| Colours and fonts (design tokens) | top of `src/styles/base.css` |
| Fonts link | `index.html` |

## Project structure

```
src/
  main.jsx              entry point
  App.jsx               page layout (section order)
  data/                 site.js, menu.js
  i18n/                 copy.js (texts), LangContext.jsx (language switch, RTL/LTR)
  lib/                  images.js (photo URLs), motion.js (animation helpers)
  hooks/                useReveal, useCountUp, useInView, useMagnetic, useScrollFx
  components/           Photo, Logo, OrderButton, Price, Pills, RevealTitle, Confetti, Icons
  sections/             Splash, Nav, Hero, Marquee, Why, ShareBox, Matchmaker,
                        Menu, QuickView, Bites, Branches, FinalCta, Footer,
                        ScrollProgress, StickyOrder
  styles/               one CSS file per section + motion.css + responsive.css
```

## Photos

Photos are Flaky's own photos hosted on Keeto. They are served resized through the free **wsrv.nl** image CDN (much faster on phones). If that fails, the original Keeto photo loads; if that fails too, a branded Flaky tile is shown. To use your own hosting later, change `src/lib/images.js`.

Previews that block outside images (for example the file preview inside claude.ai) show the branded tiles and a small note — open the page in a normal browser to see the photos.

## Using it inside another React app

Copy the `src/` folder (without `main.jsx`) into your project, add the Google Fonts `<link>` from `index.html`, then:

```jsx
import App from "./flaky/App.jsx";
import "./flaky/styles/index.css";

export default function Page() {
  return <App defaultLang="ar" />;
}
```

## Motion

All animations respect the visitor's "reduce motion" setting.
