# 🚀 Mahendra Daggupati — 3D Developer Portfolio

<div align="center">

![Portfolio Banner](public/favicon.svg)

**A high-performance, immersive 3D developer portfolio built with React, Vite, TypeScript, and Three.js.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.168-black?logo=threedotjs&logoColor=white&style=flat-square)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?logo=greensock&logoColor=white&style=flat-square)](https://greensock.com/gsap/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[🌐 Live Demo](#) · [📄 View Resume](#) · [🐛 Report Bug](../../issues)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Technology Stack](#️-technology-stack)
- [📁 Folder Structure](#-folder-structure)
- [💻 Setup Instructions](#-setup-instructions)
- [🗄️ SQL Schema](#️-sql-schema)
- [🚢 Deployment](#-deployment)
- [📄 License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Typographic Hero** | Bold, animated text-driven landing section with staggered entrance effects |
| 🧊 **3D Rendering** | React Three Fiber + Three.js integration for immersive 3D elements |
| 🌀 **GSAP Animations** | Smooth scroll-triggered reveals with `ScrollTrigger` and `ScrollSmoother` |
| 💎 **Glassmorphism UI** | Premium CSS with backdrop blur, teal accent (`#5eead4`), and gradient aesthetics |
| 📜 **Inline Resume** | Hash-routed resume view (`/#resume`) rendered as a pure React component |
| 🎡 **Tech Marquee** | Scrolling animated technology showcase via `react-fast-marquee` |
| 🖱️ **Custom Cursor** | Fully custom animated cursor that reacts to interactive elements |
| 📱 **Fully Responsive** | Multi-breakpoint responsive layout for mobile through wide desktop |
| ⚡ **Lazy Loading** | `React.lazy` + `Suspense` for code-split, instant initial paint |
| 🔍 **SEO Ready** | Semantic HTML5, descriptive meta tags, and proper heading hierarchy |

---

## 🛠️ Technology Stack

### Core
| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.3.1 | UI framework |
| `react-dom` | ^18.3.1 | DOM rendering |
| `typescript` | ^5.5.3 | Static typing |
| `vite` | ^5.4.1 | Build tool & dev server |

### 3D & Animation
| Package | Version | Purpose |
|---|---|---|
| `three` | ^0.168.0 | 3D graphics library |
| `@react-three/fiber` | ^8.17.10 | React renderer for Three.js |
| `@react-three/drei` | ^9.120.4 | Useful helpers for R3F |
| `@react-three/cannon` | ^6.6.0 | Physics engine |
| `@react-three/rapier` | ^1.5.0 | Rapier physics integration |
| `@react-three/postprocessing` | ^2.16.3 | Post-processing effects |
| `gsap` | ^3.12.7 | Animation engine |
| `@gsap/react` | ^2.1.1 | GSAP React integration |

### UI & Utilities
| Package | Version | Purpose |
|---|---|---|
| `react-icons` | ^5.3.0 | Icon library |
| `react-fast-marquee` | ^1.6.5 | Scrolling marquee component |
| `@vercel/analytics` | ^1.4.1 | Vercel Analytics integration |

---

## 📁 Folder Structure

```
My_3D_Portfolio/
├── public/                          # Static assets served as-is
│   ├── favicon.svg                  # Site favicon
│   ├── Mahendra_Daggupati_Resume.md # Raw resume source
│   └── images/                      # Project screenshots & assets
│
├── src/                             # Application source code
│   ├── main.tsx                     # React entry point
│   ├── App.tsx                      # Root component & hash-routing
│   ├── App.css                      # Root-level app styles
│   ├── index.css                    # Global CSS variables & reset
│   ├── vite-env.d.ts                # Vite type declarations
│   │
│   ├── components/                  # All UI section components
│   │   ├── MainContainer.tsx        # Layout wrapper, assembles all sections
│   │   ├── Navbar.tsx               # Sticky navigation with scroll detection
│   │   ├── TypographicHero.tsx      # Animated hero/landing section
│   │   ├── About.tsx                # About me section
│   │   ├── Skills.tsx               # Skills grid with icons
│   │   ├── TechStack.tsx            # Animated tech stack marquee
│   │   ├── Work.tsx                 # Project cards / portfolio work
│   │   ├── WorkImage.tsx            # Image component for work cards
│   │   ├── Career.tsx               # Education & experience timeline
│   │   ├── Contact.tsx              # Contact form section
│   │   ├── Resume.tsx               # Inline resume view (hash-routed)
│   │   ├── Loading.tsx              # Full-screen loading screen
│   │   ├── Cursor.tsx               # Custom animated mouse cursor
│   │   ├── SocialIcons.tsx          # Floating social media links
│   │   ├── HoverLinks.tsx           # Reusable animated hover link
│   │   │
│   │   ├── styles/                  # Co-located component stylesheets
│   │   │   ├── style.css            # Shared utility styles
│   │   │   ├── TypographicHero.css  # Hero section styles
│   │   │   ├── Navbar.css           # Navigation styles
│   │   │   ├── About.css            # About section styles
│   │   │   ├── Skills.css           # Skills section styles
│   │   │   ├── Work.css             # Work/projects styles
│   │   │   ├── Career.css           # Career/timeline styles
│   │   │   ├── Contact.css          # Contact form styles
│   │   │   ├── Resume.css           # Resume view styles
│   │   │   ├── Loading.css          # Loading screen styles
│   │   │   ├── Cursor.css           # Custom cursor styles
│   │   │   └── SocialIcons.css      # Social icons styles
│   │   │
│   │   └── utils/                   # Reusable utility functions
│   │       ├── GsapScroll.ts        # GSAP ScrollTrigger setup
│   │       ├── initialFX.ts         # Page entrance animation init
│   │       └── splitText.ts         # Text splitting utility for GSAP
│   │
│   ├── context/                     # React Context providers
│   │   └── LoadingProvider.tsx      # Global loading state provider
│   │
│   ├── assets/                      # Internal bundled assets (SVGs, etc.)
│   └── types/                       # Shared TypeScript type definitions
│
├── index.html                       # Vite HTML entry template
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # Root TypeScript config
├── tsconfig.app.json                # App-specific TS config
├── tsconfig.node.json               # Node-specific TS config
├── eslint.config.js                 # ESLint flat config
├── package.json                     # Dependencies & npm scripts
├── .gitignore                       # Git ignore rules
├── LICENSE                          # MIT License
└── README.md                        # This file
```

---

## 💻 Setup Instructions

### Prerequisites

Make sure you have the following installed:

- **Node.js** — v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** — v9.0.0 or higher (bundled with Node.js)
- **Git** — [Download](https://git-scm.com/)

You can verify your versions:
```bash
node --version   # should be >= 18.0.0
npm --version    # should be >= 9.0.0
git --version
```

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/My_3D_Portfolio.git
cd My_3D_Portfolio
```

> 💡 Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

---

### 2. Install Dependencies

```bash
npm install
```

This installs all packages listed in `package.json`, including React, Three.js, GSAP, and all dev tools.

---

### 3. Run Development Server

```bash
npm run dev
```

The site will be available at **`http://localhost:5173`**.

The dev server supports:
- ⚡ Hot Module Replacement (HMR)
- 🌐 Network access via `--host` flag (accessible on your local network)

---

### 4. Build for Production

```bash
npm run build
```

Outputs optimized static files to the `dist/` directory. The build process:
1. Runs TypeScript type checking (`tsc -b`)
2. Bundles and minifies with Vite

---

### 5. Preview Production Build

```bash
npm run preview
```

Serves the `dist/` folder locally to test the production build before deployment.

---

### 6. Lint the Code

```bash
npm run lint
```

Runs ESLint with the flat config (`eslint.config.js`) to catch code quality issues.

---

### Available Scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Start local dev server with HMR |
| Build | `npm run build` | Type-check + production bundle |
| Preview | `npm run preview` | Preview the production build |
| Lint | `npm run lint` | Run ESLint on all source files |

---

## 🗄️ SQL Schema

> This portfolio is a **static front-end** application and does not use a relational database in production. However, the following schema represents a suggested structure if you extend this project with a **contact form backend** or **portfolio CMS**.

### Use Cases
- Store contact form submissions
- Track project metadata dynamically
- Admin panel for managing portfolio content

---

```sql
-- ============================================================
-- DATABASE: mahendra_portfolio
-- Description: Schema for portfolio backend (contact, projects)
-- ============================================================

CREATE DATABASE IF NOT EXISTS mahendra_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE mahendra_portfolio;

-- ------------------------------------------------------------
-- TABLE: contact_submissions
-- Stores messages submitted via the contact form
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_submissions (
    id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    full_name     VARCHAR(100)    NOT NULL,
    email         VARCHAR(255)    NOT NULL,
    subject       VARCHAR(255)        NULL,
    message       TEXT            NOT NULL,
    ip_address    VARCHAR(45)         NULL COMMENT 'IPv4 or IPv6',
    submitted_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_read       TINYINT(1)      NOT NULL DEFAULT 0,
    is_replied    TINYINT(1)      NOT NULL DEFAULT 0,

    PRIMARY KEY (id),
    INDEX idx_email (email),
    INDEX idx_submitted_at (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- TABLE: projects
-- Stores portfolio project entries for a potential CMS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
    id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    title         VARCHAR(150)    NOT NULL,
    slug          VARCHAR(150)    NOT NULL UNIQUE COMMENT 'URL-friendly identifier',
    description   TEXT                NULL,
    tech_stack    JSON                NULL COMMENT 'Array of technology names',
    live_url      VARCHAR(500)        NULL,
    github_url    VARCHAR(500)        NULL,
    image_url     VARCHAR(500)        NULL,
    is_featured   TINYINT(1)      NOT NULL DEFAULT 0,
    display_order TINYINT UNSIGNED NOT NULL DEFAULT 0,
    created_at    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    INDEX idx_slug (slug),
    INDEX idx_featured (is_featured),
    INDEX idx_order (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- TABLE: skills
-- Stores skills data for dynamic rendering
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS skills (
    id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    name          VARCHAR(100)    NOT NULL,
    category      ENUM('language','framework','tool','database','cloud','other')
                                  NOT NULL DEFAULT 'other',
    proficiency   TINYINT UNSIGNED NOT NULL DEFAULT 80 COMMENT 'Percentage 0-100',
    icon_key      VARCHAR(100)        NULL COMMENT 'react-icons key name',
    display_order TINYINT UNSIGNED NOT NULL DEFAULT 0,

    PRIMARY KEY (id),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- TABLE: career_timeline
-- Stores education and work experience entries
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS career_timeline (
    id            INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    type          ENUM('education','experience') NOT NULL DEFAULT 'experience',
    institution   VARCHAR(200)    NOT NULL,
    role          VARCHAR(200)        NULL COMMENT 'Job title or degree name',
    location      VARCHAR(150)        NULL,
    start_date    DATE            NOT NULL,
    end_date      DATE                NULL COMMENT 'NULL means current/present',
    description   TEXT                NULL,
    display_order TINYINT UNSIGNED NOT NULL DEFAULT 0,

    PRIMARY KEY (id),
    INDEX idx_type (type),
    INDEX idx_start_date (start_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- SAMPLE DATA: projects (optional seed)
-- ------------------------------------------------------------
INSERT INTO projects (title, slug, description, tech_stack, live_url, github_url, is_featured, display_order) VALUES
(
    '3D Developer Portfolio',
    '3d-developer-portfolio',
    'An immersive, fully responsive personal portfolio with 3D rendering, GSAP animations, and a typographic hero section.',
    '["React", "TypeScript", "Three.js", "GSAP", "Vite", "CSS"]',
    'https://mahendra.dev',
    'https://github.com/YOUR_GITHUB_USERNAME/My_3D_Portfolio',
    1,
    1
);
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to GitHub Pages

```bash
# Build
npm run build

# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run deploy
```

> ⚠️ For GitHub Pages, set `base: '/My_3D_Portfolio/'` in `vite.config.ts`.

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repo at [netlify.com](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
Copyright (c) 2026 Mahendra Daggupati
```

---

<div align="center">

**Made with ❤️ by [Mahendra Daggupati](https://github.com/YOUR_GITHUB_USERNAME)**

⭐ Star this repo if you find it useful!

</div>
# mahendra-portfolio
