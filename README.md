# Bushra Waqar — Portfolio Website

A responsive, single-page engineering and technology portfolio built with **Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide icons**. The visual direction follows the supplied `plan.md`: dark technical editorial styling, high-contrast typography, a martial-arts-inspired hero, generous whitespace, restrained motion and mobile-first layouts.

## Included sections

1. Hero — name, Karachi location, introduction and the two primary actions.
2. About — education, current preparation and professional background.
3. Expertise — Engineering & Technology, Digital Operations, Creative & Communication.
4. Projects — six case-study entries using Problem → Architecture/Stack → Outcome/Impact.
5. Achievements — Azadi Martial Arts Festival 2024 gold and national ju-jitsu championship bronze medals.
6. Education & Direction — Usman Public Higher Secondary School and current engineering interests.
7. Contact — email, LinkedIn and GitHub link placeholder.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check a production build

```bash
npm run build
npm run start
```

## Publish the code to GitHub

1. Create a new **public** repository on GitHub, for example `bushra-waqar-portfolio`.
2. Open a terminal inside this extracted project folder.
3. Run the following commands (replace the GitHub username/repository if needed):

```bash
git init
git add .
git commit -m "Build Bushra Waqar portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bushra-waqar-portfolio.git
git push -u origin main
```

If Git asks you to authenticate, complete the sign-in flow in your browser or use GitHub's recommended Git credential manager.

## Deploy publicly with Vercel

1. Sign in to [Vercel](https://vercel.com/) using GitHub.
2. Choose **Add New → Project** and import `bushra-waqar-portfolio`.
3. Keep the detected framework as **Next.js** and the default build settings.
4. Select **Deploy**. Vercel will build the site and provide a public `*.vercel.app` URL.
5. Future pushes to the connected `main` branch will trigger new deployments automatically.

No environment variables are required for the current version.

## Before publishing — personalize these details

### 1. GitHub profile URL

The GitHub link supplied for this project was `https://github.com/dashboard`, which is a logged-in dashboard rather than a public profile. In `app/page.tsx`, replace:

```ts
const GITHUB = "https://github.com/dashboard";
```

with your public profile, for example `https://github.com/your-username`.

### 2. Arduino and other project evidence

The site deliberately does **not** invent Arduino project names, sensor configurations, code repositories, measured results or impact metrics. The Arduino, Python, Excel and design entries are structured placeholders/experience summaries. Update each entry in the `projects` array in `app/page.tsx` with your real project:

- **Problem:** what you wanted to solve or investigate.
- **Architecture:** board, components, tools, libraries and relevant stack.
- **Outcome:** what works, what you tested, limitations and what you learned.

Add photos to `public/` and link public GitHub repositories or demos when available. Do not publish confidential Sufi Tech Store information or customer data.

### 3. Martial arts and education details

Confirm the exact official competition names, medal categories and education wording before publication. Add certificates or event photos only if you have permission to share them.

### 4. Site metadata

Edit the title and description in `app/layout.tsx` once you have chosen a public domain. Add a custom domain in Vercel if desired.

## Design and accessibility notes

- Responsive layouts for mobile (320–767px), tablet (768–1023px) and desktop (1024px+).
- Semantic sections, descriptive image alt text, labelled controls and keyboard-operable navigation/modal controls.
- Motion is restrained and the site respects `prefers-reduced-motion`.
- The hero image is a generated visual concept, not a photograph of Bushra. Replace it with a real, permission-cleared martial arts photograph if preferred.
- Google Fonts are loaded remotely; system fallbacks remain available if they cannot load.

## Main project structure

```text
bushra-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   ├── dojo-hero.png
│   └── favicon.svg
├── .gitignore
├── .env.example
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── plan.md
├── package.json
├── tsconfig.json
└── README.md
```
