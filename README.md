# Mahendra Daggupati - 3D Developer Portfolio

A dynamic, immersive, and fully responsive 3D web portfolio built specifically for showcasing the projects, skills, and background of **Mahendra Daggupati**, an aspiring Java Full Stack Developer. 

## 🌐 Live Preview
*To be added once deployed on GitHub Pages, Vercel, or Netlify.*

## 🚀 Features
- **Immersive 3D Experience**: Integrated with React Three Fiber and Three.js to render a sleek, performant 3D character model on the landing page.
- **GSAP Animations**: Smooth scrolling and reveal animations built with GreenSock (GSAP) and ScrollSmoother for an ultra-premium feel.
- **Dynamic Routing & SPA Feel**: In-built custom views, including an embedded dynamic Resume component rendered purely via React without expensive page reloads.
- **Component-Driven Architecture**: Built completely with React, Vite, and TypeScript.
- **Glassmorphism UI**: High-end styling utilizing CSS backdrops and teal accent colors (`#5eead4`).

## 🛠️ Technology Stack
- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **TypeScript**: Typed logic for scalability and error prevention
- **3D Rendering**: Three.js, React Three Fiber, React Three Drei
- **Animations**: GSAP (ScrollTrigger, ScrollSmoother)
- **Styling**: Modern Vanilla CSS with CSS Variables & Glassmorphism

## 💻 Local Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/mahendra-daggupati/mahendra-portfolio.git
   cd mahendra-portfolio
   ```

2. **Install Dependencies**
   Ensure you have Node.js installed (v18+ recommended).
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The project will be available locally at `http://localhost:5173`.

4. **Build for Production**
   ```bash
   npm run build
   ```
   This generates a `dist/` directory ready to be deployed to any static host.

## 📁 Repository Structure
- `/src/components` - Houses all React UI sections (Navbar, Hero, Work, Contact, Resume)
- `/src/components/styles` - Localized CSS files corresponding to components
- `/src/components/Character` - 3D Model logic and Canvas rendering
- `/public` - Static assets, images, and model binaries (`.glb` files)

## 📄 License
This project is open-source and available under the [MIT License](LICENSE). 
Copyright (c) 2026 Mahendra Daggupati.
