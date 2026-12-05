# Eshanth Donikena — Interactive 3D Portfolio

A responsive, Apple-inspired dark portfolio built with React, Vite, Three.js via React Three Fiber, Drei and Framer Motion. The hero sculpture is generated in code (no external 3D model required).

## Included

- Interactive 3D hero sculpture with animated geometry, orbit rings and particles
- Responsive dark UI with subtle motion and reduced-motion support
- About, selected projects, skills, education, achievements, certifications and contact sections
- Links to the three GitHub projects, GitHub profile, LinkedIn and email

## 1. Run locally

Install Node.js 20 or newer, then open a terminal in this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create and preview a production build:

```bash
npm run build
npm run preview
```

## 2. Deploy to your GitHub Pages portfolio

The Vite base path is currently `/`, suitable for a GitHub *user site* repository named `Eshanth1727.github.io`.

1. Create or open the repository `Eshanth1727.github.io` on GitHub.
2. Copy this project into that repository (or push this folder as its contents).
3. Make sure Git is configured and the repository has an `origin` remote.
4. Run:

   ```bash
   npm install
   npm run deploy
   ```

5. In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `gh-pages`, folder `/ (root)` if it is not selected automatically.
6. After publishing, the site should be available at `https://eshanth1727.github.io/`.

### If you use a differently named project repository

If the repository is instead named `my-portfolio`, update `vite.config.js` to:

```js
export default defineConfig({
  plugins: [react()],
  base: '/my-portfolio/'
})
```

Then run `npm run deploy` again. The repository name and base path must match exactly.

## 3. Personalise the content

Most portfolio content is in `src/App.jsx`:

- `projects`: project titles, descriptions, technology tags and GitHub links
- `skills`: skill groups and tools
- About, education, hackathon and certification text: edit the corresponding JSX sections
- Contact email and social links: update the `mailto:` and profile URLs

The animated 3D object is in `src/components/OrbScene.jsx`. Its materials, lights, orbit rings, particle count and movement can be adjusted there. Global styling and responsive breakpoints are in `src/styles.css`.

## Notes

- The project uses Google Fonts (Manrope and DM Mono); if fonts cannot load, local sans-serif fallbacks are used.
- The 3D canvas requires WebGL. The rest of the page remains readable if the browser cannot render WebGL.
- Review every personal detail and certification name before publishing. Update any item that has changed since this portfolio content was prepared.
