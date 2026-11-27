# Atiwit Sombatyanuchit — Portfolio

Personal portfolio for cooperative education and web development internship applications.

[View website](https://portfolio-sand-iota-52.vercel.app) · [GitHub](https://github.com/bolmbu) · [LinkedIn](https://www.linkedin.com/in/atiwit-s)

## Projects

- **Sketch2Spec** — A university project that connects floor-plan detection with an editable 2D/3D interface. The case study covers my contributions, implementation decisions, and prototype limitations.
- **VirtualFence** — A computer vision project for detecting people inside a restricted area.
- **Thai Handwriting Dataset** — A project for collecting and preparing Thai handwriting data for model training.

Each project page includes screenshots and a demonstration video. The site also includes my education, technical skills, certificates, contact details, and a downloadable resume.

## Stack

Next.js, React, TypeScript, and CSS. Interactive dialogs and accordions use [Radix UI](https://www.radix-ui.com/primitives); icons use [Lucide](https://lucide.dev). DM Sans and IBM Plex Sans Thai are self-hosted through [Fontsource](https://fontsource.org).

## Run locally

Use Node.js 22 LTS or a supported newer LTS release.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run build      # Create a production build
npm start          # Run the production server
npm run format     # Format source files
npm run format:check
```

## Source

| Path                       | Contents                                                    |
| -------------------------- | ----------------------------------------------------------- |
| `app/`                     | Home page, project pages, and shared styles                 |
| `components/`              | Navigation, media dialogs, and technical accordion          |
| `data/portfolio.ts`        | Profile, project descriptions, skills, and certificates     |
| `public/images/`           | Profile photos, screenshots, videos, and certificate images |
| `public/Atiwit_Resume.pdf` | Downloadable resume                                         |

Hosted on Vercel.
