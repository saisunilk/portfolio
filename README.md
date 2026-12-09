# Sunil Kukka | Portfolio

React + TypeScript + Tailwind CSS + Framer Motion + Lucide. Content is in `src/data/content.ts`.

## Run locally
```bash
npm install
cp .env.example .env     # then add your Web3Forms key
npm run dev              # http://localhost:5173
npm run build && npm run preview
```

## Replace before deploying
1. **Project links** in `src/data/content.ts`: every `REPLACE-...` GitHub and live URL (buttons show "link pending" until you do).
2. **Screenshots**: put images in `public/projects/` and set `image: "/projects/name.png"` on each project.
3. **Contact form**: get a free access key at https://web3forms.com (enter your email), then set `VITE_WEB3FORMS_KEY` in `.env` and in your host's environment variables.
4. **Canonical URL** in `index.html` (`REPLACE-WITH-YOUR-DOMAIN`).
5. **Resume**: `public/Sunil_Kukka_Resume.pdf` (already your uploaded resume; overwrite to update).

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel (Vite preset detected: build `npm run build`, output `dist`), add `VITE_WEB3FORMS_KEY` under Settings > Environment Variables, deploy.
Render static site: build `npm install && npm run build`, publish directory `dist`, same env variable.
