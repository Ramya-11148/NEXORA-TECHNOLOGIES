# NEXORA TECHNOLOGIES

> **"Beyond Technology. Into Tomorrow."**

A futuristic luxury IT company website built with **React**, **Vite**, **React Router**, and custom **CSS3** design tokens.

## Brand System

| Token | Hex | Usage |
| --- | --- | --- |
| Deep Forest Black | `#0B100E` | Primary dark background |
| Dark Emerald | `#14251D` | Elevated surfaces & glass cards |
| Electric Lime | `#C6F36A` | Primary accent, highlights, CTAs |
| Soft Mint | `#8EE6C1` | Secondary accent & glow balance |
| Ivory White | `#F5F5EC` | High-contrast text & light mode base |

- **Display Font:** Space Grotesk
- **Body Font:** Inter
- **Themes:** Dark (default) & Light architectural ivory mode with `localStorage` persistence.

## Pages (14 Complete Routes)

1. `/` — Home (`Engineering Tomorrow. Today.`)
2. `/about` — About Us (`Technology With Purpose. Innovation Without Limits.`)
3. `/services` — Services (`Digital Solutions. Designed for What's Next.`)
4. `/process` — Our Process (`From Vision to Reality.`)
5. `/technologies` — Technologies (`Powered by Modern Technology.`)
6. `/projects` — Projects (`Ideas Into Impact.`) with interactive case study modal
7. `/why-choose-us` — Why Choose Us (`Why Businesses Choose Nexora.`)
8. `/team` — Our Team (`Meet the Minds Behind Innovation.`)
9. `/testimonials` — Testimonials (`Trusted by People. Driven by Results.`)
10. `/careers` — Careers (`Build the Future With Us.`) with role selection & resume upload preview
11. `/faq` — FAQ with interactive category filters & accordion
12. `/contact` — Contact (`Let's Create Something Extraordinary.`) with form validation
13. `/login` — Login with password visibility toggle & simulated forgot password flow
14. `/register` — Register with full frontend validation

## Folder Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── images/                # Hero 3D visual, project showcases & team portraits
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── context/ThemeContext.jsx
    ├── data/siteData.js
    ├── hooks/
    │   ├── useScrollReveal.jsx
    │   ├── useTilt.js
    │   └── useMagnetic.js
    ├── styles/
    │   ├── variables.css
    │   ├── global.css
    │   ├── layout.css
    │   └── pages.css
    ├── components/
    │   ├── Navbar.jsx / Navbar.css
    │   ├── Footer.jsx / Footer.css
    │   ├── Hero.jsx / Hero.css
    │   ├── ServiceCard.jsx / ServiceCard.css
    │   ├── ProjectCard.jsx / ProjectCard.css
    │   ├── ProjectModal.jsx / ProjectModal.css
    │   ├── Statistics.jsx / Statistics.css
    │   ├── Testimonials.jsx / Testimonials.css
    │   ├── FAQ.jsx / FAQ.css
    │   ├── ContactForm.jsx / ContactForm.css
    │   ├── BrandMark.jsx
    │   ├── TechIcons.jsx
    │   ├── MagneticButton.jsx
    │   ├── CursorGlow.jsx
    │   ├── PageHeader.jsx
    │   ├── PageLoader.jsx
    │   └── BackToTop.jsx
    └── pages/                 # All 14 pages + NotFoundPage
```

## Getting Started

> Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Static Frontend Note

This is a static frontend application. All forms (Contact, Career Application, Resume Upload, Login, Forgot Password, and Register) include complete client-side validation and realistic preview states, clearly prepared for future backend/API integration.
