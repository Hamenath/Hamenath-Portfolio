<div align="center">

# Hamenath B — MERN Stack Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live-hamenath.online-34d399?style=for-the-badge&logo=vercel&logoColor=black)](https://hamenath.online)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=three.js)](https://docs.pmnd.rs/react-three-fiber)

**MERN Stack Developer** building full-stack web applications with **MongoDB, Express, React, and Node.js**, paired with clean UI and AI integrations.  
*Smart India Hackathon 2025 National Winner.*

</div>

---

## Highlights

- **MERN-First Positioning**: Focused on end-to-end JavaScript/TypeScript engineering — MongoDB schemas, Express REST APIs, React/Next.js interfaces, and Node.js runtimes.
- **Clean Mint-Accent UI System**: CSS design tokens in `globals.css` (`#34d399` primary mint accent, neutral dark surfaces, WCAG AA text contrast) with a reusable `SectionWrapper` component.
- **Performance-First 3D & Motion**:
  - `HeroScene`: Dynamically loaded (`ssr: false`) Three.js wireframe icosahedron with `dpr={[1, 1.5]}`, `IntersectionObserver` loop pausing, and `useReducedMotion` fallback.
  - `MernOrbit`: Interactive orbiting MERN stack nodes with hover labels.
  - `RequestFlow`: Animated SVG architecture diagram (`Browser → React → Express API → MongoDB`).
  - `TiltCard`: Cursor-reactive 3D perspective project cards (disabled on touch devices & reduced motion).
- **Accessibility & SEO**: Semantic HTML landmarks, `aria-label` on icon controls, `mailto:` primary contact, JSON-LD `Person` schema, and `sitemap.xml`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| **3D & Smooth Scroll** | `@react-three/fiber`, `@react-three/drei`, `three`, Lenis |
| **Backend & Database** | Node.js, Express.js, MongoDB, Mongoose, Firebase, REST APIs |
| **Tooling** | ESLint 9, Git, GitHub, Vercel |

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css        # Mint-green design tokens & theme variables
│   ├── layout.tsx         # Metadata, OpenGraph, Twitter, JSON-LD Person schema
│   └── page.tsx           # Homepage sections (Hero → About → Experience → Skills → Projects → Contact → Footer)
└── components/
    ├── Hero.tsx           # Headline, MERN bio, Resume download, dynamic 3D HeroScene
    ├── About.tsx          # Profile, timeline, RequestFlow & MernOrbit
    ├── Experience.tsx     # Interactive expandable work history
    ├── Skills.tsx         # 4-group grid (Frontend, Backend, Database, Tools)
    ├── Projects.tsx       # Featured & other projects with TiltCard & stackLine
    ├── Contact.tsx        # mailto: primary CTA, Gmail secondary, social links
    └── ui/                # SectionWrapper, HeroScene, MernOrbit, RequestFlow, TiltCard
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Lint & production build
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Contact

- **Portfolio**: [https://hamenath.online](https://hamenath.online)
- **Email**: [hamenathmurali@gmail.com](mailto:hamenathmurali@gmail.com)
- **GitHub**: [@Hamenath](https://github.com/Hamenath)
- **LinkedIn**: [hamenathbdesigner](https://www.linkedin.com/in/hamenathbdesigner)
