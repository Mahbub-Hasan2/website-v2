# mahbubdev1.vercel.app

Personal website of Munir Uddin Mahbub. Built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # local development
npm test         # tests
npm run images   # run after adding a picture to public/images
npm run build    # production build, written to build/
```

## Where to change things

| File | What |
| --- | --- |
| `src/data/projects.js` | Projects and their case studies |
| `src/data/posts.js` | Blog articles |
| `src/data/site.js` | Phone, location, resume and social links |
| `docs/resume.html` | The resume. Run `npm run resume` after a change to make `public/resume.pdf` |
| `src/data/seo.js` | Title and description of every page |
| `src/components/Skills.jsx`, `Services.jsx` | Skills and services |

Projects added in the old dashboard (`mahbub-backend`) still appear on the Projects page.
`scripts/static-pages.js` runs after the build and writes every page as ready HTML, the sitemap and the 404 page.
