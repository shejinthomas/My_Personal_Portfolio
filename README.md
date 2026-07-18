# Portfolio

A modern, responsive developer portfolio built with Vite. Deploy for free on [Render](https://render.com).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customize your portfolio

Edit these files to make it yours:

| What to change | File |
|---|---|
| Name, bio, projects, contact links | `index.html` |
| Colors, fonts, layout | `src/styles/main.css` |
| Interactions & animations | `src/main.js` |

**Placeholder values to update in `index.html`:**
- Your name (currently "Shejin")
- Email: `your.email@example.com`
- GitHub, LinkedIn, Twitter links
- Project titles, descriptions, and links
- Skills and experience stats

## Deploy to Render (free)

### Option A — Blueprint (recommended)

1. Push this repo to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint**.
3. Connect your GitHub repo. Render reads `render.yaml` automatically.
4. Click **Apply**. Your site will be live at `https://portfolio-xxxx.onrender.com`.

### Option B — Manual static site

1. Push this repo to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Static Site**.
3. Connect your GitHub repo.
4. Use these settings:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **Create Static Site**.

### Custom domain (optional)

In your Render static site settings → **Custom Domains**, add your domain and follow the DNS instructions.

## Build for production

```bash
npm run build
npm run preview
```

The built files are output to the `dist/` folder.

## Tech stack

- [Vite](https://vitejs.dev) — build tool
- Vanilla HTML, CSS, JavaScript — no framework overhead
- Render Static Site — free hosting
