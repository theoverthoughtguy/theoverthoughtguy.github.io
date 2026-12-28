# theOverthoughtGuy

The brand website for theOverthoughtGuy, built with React Native and Expo for web.

## Run locally

Install dependencies, then start the Expo development server:

```bash
npm install
npm run web
```

The parent site opens with The Thought Loop. Its Quests tab contains the first featured territory,
The Marauder's Map, which remains independently deployed on Cloudflare.

## Deploy to GitHub Pages

The `main` branch deploys automatically through `.github/workflows/deploy-pages.yml`.
The workflow exports the Expo web app to `dist` and publishes that folder as the parent site.

The Marauder's Map remains an independent Cloudflare deployment. The parent site's Quests tab
links to `https://unofficial-hp-worldfanmap.theoverthoughtguy.workers.dev/` rather than embedding
or copying the Worker.
