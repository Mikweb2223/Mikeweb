# Mikeweb portfolio

React + Vite portfolio for Adefioye Micheal Adeleke (Mikeweb).
Two themes (white/brown/gold and brown/pale gold), a booking form that sends to WhatsApp, and a built-in chat assistant.

## Run it locally
Requires Node.js 18 or newer.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # creates the dist/ folder

## Deploy
**Netlify:** push to GitHub, then "Add new site > Import from Git". Build command `npm run build`, publish directory `dist`.
**Vercel:** import the repo; it detects Vite automatically.
**GitHub Pages / any static host:** upload the contents of `dist/` after `npm run build`.

## Where to edit things
- `src/data.js`: your name, WhatsApp number, social links, services, process steps and projects.
- `src/assets/`: project screenshots and your portrait. Replace a file, keep the same name.
- `src/reply.js`: what the chat assistant answers.
- `src/styles.css`: colors are at the top (`--ink`, `--gold` and so on). Brown is #603E1E and pale gold is #F1D9A8.
- `src/App.jsx`: page sections. `src/components/`: Chat, Booking form, Arrow icon.

## Add a project
In `src/data.js`, import a screenshot at the top and add an entry to `PROJECTS`:

    import newproject from './assets/newproject.jpg'
    { t:"Project name", k:"Type", d:"One-line description.", u:"https://link", img:newproject }

Use a 16:9 screenshot so the card crop looks right.

## Notes
- `CONFIG.email` is a placeholder and isn't shown on the page. Set it before using it anywhere.
- The chat assistant is scripted (no AI service). It can later be connected to a real AI API through a small backend.
