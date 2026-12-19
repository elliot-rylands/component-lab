<img src=".github/preview.gif" width="100%" alt="Component Lab: Figma buttons that actually click">

**Figma buttons that actually click.** I pulled a design system out of Figma over MCP and turned it into a small React library, set up so every pull request gets its own Vercel preview. Same components, two themes, one swapped token layer.

[Live lab](https://component-lab-gamma.vercel.app) · [Write-up](https://elliotrylands.com/notes/figma-design-system-to-react-library-with-prs)

---

# Component Lab

Interactive Tailwind components (Buttons + Toggles) pulled from Figma via MCP,
housed so every pull request gets a Vercel preview URL.

- Design tokens in `src/styles/tokens.css`
- Button: seven hierarchies, five sizes, destructive, dot-leading
- Toggle: sm/md, label + supporting text, `role="switch"`
- GOV.UK theme scope: same components, swapped token layer

Live lab: [component-lab-gamma.vercel.app](https://component-lab-gamma.vercel.app)

Companion tutorial: [Make Your Figma Buttons Actually Clickable](https://elliotrylands.com/notes/figma-design-system-to-react-library-with-prs)

## Run locally

```bash
npm install
npm run dev
```

## Stack

- Vite + React
- CSS custom properties for design tokens
- No component library dependency

## Deploy

Connect this repo to Vercel. Every push to `main` deploys production. Every pull
request gets a preview URL. PR previews come from the Vercel Git integration.
