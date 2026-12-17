# Warda Amin · Engineering Portfolio

Source for [vardaamin.github.io](https://vardaamin.github.io), the portfolio of Warda Amin, Electrical Engineering, University of Central Punjab.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. No other runtime dependencies.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
```

## Deployment

Every push to `main` builds the site and deploys `out/` to GitHub Pages through `.github/workflows/deploy.yml`. In the repository settings, Pages must use **GitHub Actions** as its source.

## Updating content

All text lives in `src/content/`, so the components do not need to change for routine updates.

| File | What it holds |
|---|---|
| `profile.ts` | Name, intro, portrait, CGPA, contact links, CV path, site URL, education, courses, honours |
| `experience.ts` | Experience timeline and leadership roles |
| `projects.ts` | Featured case studies (each gets a page at `/work/<slug>/`), their figures, the notebook gallery and the "Other work" index |
| `skills.ts` | Skill groups, research areas and the intended research direction |

To add a featured project, add an object to `featuredProjects`; its case-study page is generated automatically. Figures go in `public/images/` and are listed with the `fig(src, width, height, alt, caption, video?)` helper. The CV served by the download button is `public/Warda_Amin_CV.pdf`.

A value that is not known yet can be written as `placeholder("hint")` (from `types.ts`). It renders with a dashed outline so it is easy to find before publishing.

## Structure

```
src/
  app/            layout (fonts, metadata, theme script), home page, /work/[slug] case studies, sitemap, robots
  components/     Hero, HeroSchematic, About, Experience, Work, Media, Sections (skills, research, education, contact), drawings
  content/        all editable content
public/
  images/         project figures, renders and short CAD motion studies
```

## Design notes

- Palette: warm paper and ink neutrals with a single oxidised-copper accent; a muted green is used only for signal traces.
- Type: Newsreader (serif) for names and headings, Geist for body text, Geist Mono for labels and technical detail.
- Light and dark themes follow the system setting and can be toggled; the choice is remembered.
- Motion is limited to reveal-on-scroll, the hero diagram and short muted video loops, and is turned off for visitors who prefer reduced motion.
- The hero diagram and the PPG trace are illustrations and are labelled as such; they are not measured data.
