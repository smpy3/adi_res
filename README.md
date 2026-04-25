# Aditya Modi Portfolio

This project is a premium portfolio website built with Next.js, Tailwind, GSAP ScrollTrigger, and Framer Motion.

## What this site includes

- Strong hero section for first impression
- Recruiter-friendly projects section
- Animated storytelling sections
- Data-driven project categories
- Easy future expansion
- Static export support for GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Where to edit content

Update this file:

`src/data/portfolio.ts`

That file contains:

- profile info
- stats
- specialties
- project categories
- timeline
- education
- skills

## How to add a new project

Inside `src/data/portfolio.ts`, find `projectCategories`.

Add a new project object inside any category:

```ts
{
  title: "New Project",
  period: "2026",
  summary: "Short explanation of what it does.",
  href: "https://your-project-link.com",
  tags: ["AI", "Python", "LLM"],
  impact: "Why this project matters to a client."
}
```

## How to add a new category

Add another object inside `projectCategories`:

```ts
{
  name: "New Category",
  eyebrow: "Category Label",
  description: "Short category description.",
  projects: []
}
```

## Main code structure

- `src/app/page.tsx` - page assembly
- `src/components/hero-section.tsx` - hero section
- `src/components/credibility-strip.tsx` - trust and value section
- `src/components/projects-showcase.tsx` - projects section
- `src/components/skills-section.tsx` - skills highlight section
- `src/components/experience-section.tsx` - work history and skills
- `src/components/contact-section.tsx` - final conversion section
- `src/hooks/use-reveal.ts` - GSAP reveal animation hook

## GitHub Pages deployment

This project is already configured for static export.

### What you were missing

GitHub Pages needs a GitHub Actions workflow to build the site and publish the `out/` folder.

This repo now includes:

`.github/workflows/deploy-pages.yml`

### Build for GitHub Pages

If your repo name is `resv3`, run:

```bash
npm run build:github
```

This creates the static site in:

`out/`

### If your repo name is different

On Windows PowerShell:

```powershell
$env:GITHUB_PAGES="true"
$env:GITHUB_REPO_NAME="your-repo-name"
npm run build
```

### Deploy steps

1. Push this project to GitHub
2. Commit and push the workflow file: `.github/workflows/deploy-pages.yml`
3. In GitHub repo settings, enable GitHub Pages and set Source = GitHub Actions
4. Push to `main` and wait for the Actions run to finish

### Recommended GitHub Pages setup

- Source: GitHub Actions or `gh-pages` branch
- Publish folder: `out`

## Notes

- The site is designed to be content-first, so future edits should mostly happen in `src/data/portfolio.ts`
- If you later want a CMS, case studies page, blog, dark/light mode, or custom domain setup, this structure is ready for that
