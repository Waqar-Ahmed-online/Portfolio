# Waqar Ahmed - Portfolio

Next.js + Tailwind CSS portfolio.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit your content

Everything (summary, projects, experience, skills, education, contact details) lives in `app/data.ts`.

- **Project screenshots:** put an image in `public/projects/` and set `image: "/projects/name.png"` on that project in `app/data.ts`.
- **Project source links:** set `github: "https://github.com/..."` on a project to show a "Source code" link.
- **CV:** replace `public/Waqar_Ahmed_MERN_Developer.pdf` (keep the same file name).
- **Hero photo:** `public/waqar.png` and the eye sprites in `public/eyes/`.
