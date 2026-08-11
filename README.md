# Rehab Ashraf — Portfolio

A React + Vite + Tailwind portfolio with a Developer/Mentor mode toggle, built as an ID-badge-styled hero, animated with Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder ready to deploy.

## Project structure

```
src/
  assets/portrait.jpg       ← your photo
  context/ModeContext.jsx   ← shared Developer/Mentor toggle state
  data/content.js           ← all text content (skills, experience, projects, education, contact)
  components/
    Navbar.jsx      Sticky nav with scroll-progress bar and mode toggle
    Hero.jsx        ID-badge hero with animated headline
    Skills.jsx      Dual skill cards (Developer + Mentor)
    Experience.jsx  Timeline with scroll-driven line animation
    Projects.jsx    Project grid with hover animation
    Education.jsx   Education & certifications
    Contact.jsx     Contact card with copy-to-clipboard email
    Footer.jsx
  App.jsx
  main.jsx
```

## Customize

- **Content**: edit `src/data/content.js` — this is the only file you need to touch to update skills, jobs, projects, education, or contact details.
- **Project links**: each project in `content.js` has a `link` field. Update these to point to the actual GitHub repository for each project once you have the exact repo URLs.
- **LinkedIn**: replace the `"#"` placeholder in `contact.linkedin` inside `content.js` with your real LinkedIn URL.
- **Colors**: edit the `dev` / `mentor` accent colors in `tailwind.config.js` and `src/context/ModeContext.jsx`.
- **Photo**: replace `src/assets/portrait.jpg` with a new image (same filename, or update the import in `src/components/Hero.jsx`).

## Deploy

**Vercel**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
# then drag-and-drop the dist/ folder onto app.netlify.com/drop
```

Both give you a live URL you can put on your CV.
