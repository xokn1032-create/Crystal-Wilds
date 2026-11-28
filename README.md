# Crystal Wilds

A responsive cyberpunk-fantasy asset archive featuring the original Crystal Rabbit scene.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Deploy on Railway

1. Push this folder to a GitHub repository.
2. In Railway, create a project and choose **Deploy from GitHub repo**.
3. Select the repository. Railway will detect the Node project.
4. Build command: `npm run build`
5. Start command: `npm run preview -- --host 0.0.0.0 --port $PORT`
6. Generate a public domain in the Railway service settings.

The Three.js scene uses the original inline scene code preserved in `public/rabbit-scene.js`. The original HTML and modular reference file are kept unchanged in `legacy/`.
