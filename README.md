# Leads Hub Prototype

Clickable React/Vite prototype based on the Figma dashboard mockup.

## Local development

```bash
cd "/Users/fiwang/Documents/New project"
npm install
npm run dev
```

Default local URL: `http://localhost:5173`

## Production build

```bash
npm run build
npm run preview
```

## Netlify deployment

This project is configured for Netlify with:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect: all routes rewrite to `index.html`

### Option 1: Deploy from GitHub

1. Push this project to a GitHub repository.
2. In Netlify, choose `Add new site` -> `Import an existing project`.
3. Connect the GitHub repo.
4. Netlify should detect the settings from [netlify.toml](/Users/fiwang/Documents/New%20project/netlify.toml).
5. Trigger the first deploy.

### Option 2: Manual deploy

1. Run `npm run build`.
2. In Netlify, choose `Add new site` -> `Deploy manually`.
3. Upload the `dist` folder.

## Notes

- `netlify.toml` pins Node.js 22 for the build environment.
- The redirect rule is important if you later add client-side routes.
