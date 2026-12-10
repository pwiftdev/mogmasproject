# Mogmas website

The Mogmas landing page as a React app (Vite), served by a small Express server. Ready for Heroku.

## Run it locally

```bash
npm install
npm run dev        # live-reload dev server at http://localhost:5173
```

To try the production build exactly like Heroku runs it:

```bash
npm run build
npm start          # http://localhost:3000
```

## Deploy to Heroku

```bash
git init && git add . && git commit -m "Mogmas website"
heroku create mogmas            # or any free app name
git push heroku main            # Heroku installs, runs `npm run build`, then `npm start`
heroku open
```

Heroku uses Node 22 (set in `package.json`). The `Procfile` starts the server, which reads Heroku's `PORT`.
To use your own domain: `heroku domains:add mogmas.xyz`, then point your DNS at the target Heroku prints.

## Before launch: edit `src/config.js`

| Key | What it does |
|---|---|
| `mint` | Your LaunchMyNFT mint page. Every "Mint" button opens it. Empty = "Mint opens soon" toast. |
| `buy` | The $MOGS page on pump.fun ("Buy $MOGS" buttons + footer). |
| `x`, `telegram` | Footer links. |

## Where things live

```
src/
  App.jsx                 page order
  config.js               links (edit this)
  components/             one file + CSS per section:
    Header, Hero (giant pixel face + countdown), PlatformTicker,
    Wall (tilted 3D wall), Year2026, Timeline (X-style mock),
    MogMap (zoomable map of all 9,999), Gift, End, Buttons, Toast
  lib/faceHero.js         the animated hero face (eyes, twitch, mouth moods, aura)
  lib/mogMap.js           map drag / zoom / search / filters
  hooks/useCountdown.js   Christmas countdown
  assets/                 wordmark, sprite sheets, platform logos
  data/face.json          Mog #0's pixels for the hero
public/
  map.webp, mogs.json     the 9,999-Mog map image + per-Mog data (same order as the LaunchMyNFT upload)
  favicon.png, apple-touch-icon.png, og.jpg (link preview image)
server.js                 production server (gzip, caching, https redirect, SPA fallback)
```
