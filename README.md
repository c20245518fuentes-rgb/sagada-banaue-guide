# Sagada and Banaue Cultural Heritage Guide

A multi-page cultural heritage, tourism, and festival guide built with Astro, Tailwind CSS v4, and GSAP.

## Live Project

- GitHub: https://github.com/c20245518fuentes-rgb/sagada-banaue-guide
- Vercel: https://sagada-banaue-guide.vercel.app

## Pages

- `/` - Destination overview and featured landmarks and festivals
- `/landmarks` - Heritage, landmarks, and natural attractions
- `/festivals` - Cultural calendar, visitor etiquette, and travel tips
- `/visit` - Visitor information and tourism inquiry form

## Technology

- Astro
- Tailwind CSS v4
- GSAP and ScrollTrigger
- Persistent class-based dark mode with `localStorage`
- Responsive multi-page layout

## Color Distribution

The interface follows a 60/30/10 color system:

- 60% Mountain Fog and light surface backgrounds
- 30% Basalt, ink, text, and dark surfaces
- 10% Terrace Emerald and Rust accents

## Phase 1: Setup and Routing

- Verified the Node.js environment
- Scaffolded Astro with Tailwind CSS v4
- Defined the shared design tokens and dark-mode variants
- Created `BaseLayout`, `Header`, and `Footer`
- Scaffolded all four core routes
- Prepared the initial multi-page skeleton
- Deployed the project to Vercel

## Phase 2: Data, Components and Dark Mode

- Added 6 landmark entries in `src/data/landmarks.ts`
- Added 4 festival entries in `src/data/festivals.ts`
- Built `LandmarkCard`, `FestivalCard`, `PageHeader`, `Section`, and `ContactForm`
- Rendered content arrays with `.map()`
- Added persistent dark mode with `localStorage`
- Added responsive multi-page content and local landmark images

## Phase 3: GSAP Motion and QA

- Installed GSAP
- Added a multi-page-safe `src/scripts/animations.js`
- Added the home intro timeline
- Added inner-page header reveals
- Added `.reveal` ScrollTrigger animations
- Added the scroll progress scrub bar
- Added reduced-motion support
- Added animation cleanup for Astro navigation
- Reviewed the layout, contrast, and code structure

## Phase 4: Final Verification and Submission

- Verified `/`, `/landmarks`, `/festivals`, and `/visit`
- Verified the production build
- Verified all live routes return successfully
- Prepared the project for mobile, dark-mode persistence, and reduced-motion testing
- Completed the GitHub and Vercel submission links

## Local Development

```sh
npm install
npm run dev
```

## Production Build

```sh
npm run build
npm run preview
```
