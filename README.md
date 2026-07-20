<div align="center">

<svg viewBox="0 0 800 200" width="100%" style="max-width:800px" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#bfff00" />
      <stop offset="50%" stop-color="#e8ff80" />
      <stop offset="100%" stop-color="#bfff00" />
    </linearGradient>
    <style>
      @keyframes dash { to { stroke-dashoffset: -60; } }
      @keyframes pulse { 0%,100% { opacity: 0.15; } 50% { opacity: 0.5; } }
      @keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes glow { 0%,100% { filter: drop-shadow(0 0 4px #bfff00); } 50% { filter: drop-shadow(0 0 12px #bfff00); } }
      .grid-line { stroke: #bfff00; stroke-width: 0.5; opacity: 0.12; }
      .dash-line { stroke: #bfff00; stroke-width: 1; stroke-dasharray: 4 6; animation: dash 2s linear infinite; fill: none; }
      .pulse-dot { animation: pulse 2s ease-in-out infinite; }
      .title-text { font-family: system-ui, -apple-system, sans-serif; font-weight: 800; fill: url(#neonGrad); font-size: 28px; }
      .sub-text { font-family: system-ui, -apple-system, sans-serif; fill: #8a8d93; font-size: 13px; }
      .badge-text { font-family: system-ui, -apple-system, sans-serif; fill: #bfff00; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; }
    </style>
  </defs>

  <!-- Background grid -->
  <g opacity="0.3">
    <line class="grid-line" x1="50" y1="30" x2="750" y2="30" />
    <line class="grid-line" x1="50" y1="60" x2="750" y2="60" />
    <line class="grid-line" x1="50" y1="90" x2="750" y2="90" />
    <line class="grid-line" x1="50" y1="120" x2="750" y2="120" />
    <line class="grid-line" x1="50" y1="150" x2="750" y2="150" />
    <line class="grid-line" x1="50" y1="180" x2="750" y2="180" />
    <line class="grid-line" x1="100" y1="10" x2="100" y2="190" />
    <line class="grid-line" x1="250" y1="10" x2="250" y2="190" />
    <line class="grid-line" x1="400" y1="10" x2="400" y2="190" />
    <line class="grid-line" x1="550" y1="10" x2="550" y2="190" />
    <line class="grid-line" x1="700" y1="10" x2="700" y2="190" />
  </g>

  <!-- Animated connection lines -->
  <line class="dash-line" x1="100" y1="60" x2="250" y2="100" />
  <line class="dash-line" x1="250" y1="100" x2="400" y2="60" />
  <line class="dash-line" x1="400" y1="60" x2="550" y2="140" />
  <line class="dash-line" x1="550" y1="140" x2="700" y2="60" />
  <line class="dash-line" x1="100" y1="140" x2="400" y2="120" />
  <line class="dash-line" x1="700" y1="100" x2="400" y2="140" />

  <!-- Pulsing dots -->
  <circle class="pulse-dot" cx="100" cy="60" r="3" fill="#bfff00" style="animation-delay: 0s" />
  <circle class="pulse-dot" cx="250" cy="100" r="3" fill="#bfff00" style="animation-delay: 0.4s" />
  <circle class="pulse-dot" cx="400" cy="60" r="3" fill="#bfff00" style="animation-delay: 0.8s" />
  <circle class="pulse-dot" cx="550" cy="140" r="3" fill="#bfff00" style="animation-delay: 1.2s" />
  <circle class="pulse-dot" cx="700" cy="60" r="3" fill="#bfff00" style="animation-delay: 1.6s" />
  <circle class="pulse-dot" cx="400" cy="140" r="3" fill="#bfff00" style="animation-delay: 0.5s" />

  <!-- Main content -->
  <text class="title-text" x="400" y="95" text-anchor="middle" style="animation: fadeUp 0.8s ease-out both; filter: drop-shadow(0 0 20px rgba(191,255,0,0.3));">
    KARMA AUTOMATION
  </text>
  <text class="sub-text" x="400" y="118" text-anchor="middle" style="animation: fadeUp 0.8s ease-out 0.2s both;">
    Websites · AI Automation · System Integration
  </text>
  <text class="badge-text" x="400" y="145" text-anchor="middle" style="animation: fadeUp 0.8s ease-out 0.4s both;">
    Kanpur, India
  </text>
</svg>

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.4-00d8ff?style=flat&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/Three.js-0.185.1-000?style=flat&logo=three.js&logoColor=white)](https://threejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Formsubmit](https://img.shields.io/badge/Formsubmit-✓-bfff00?style=flat)](https://formsubmit.co)

</div>

---

**Karma Automation** is a full-spectrum web development, AI automation, and system integration company based in Kanpur, India. We build SEO-optimized websites, mobile apps, AI chatbots, and connected systems for ambitious brands.

## ✨ Features

- **Dark theme** with neon green (`#bfff00`) accent — modern, bold aesthetic
- **Canvas-based animated layouts** for each service (website wireframe, AI workflow, system integration topology, mobile mockup)
- **n8n-style workflow visualizations** — animated dashed bezier curves with flow dots
- **Fully responsive** — works on all screen sizes with proper header clearance
- **SEO-optimized** — semantic HTML, fast load times, Next.js SSR/SSG
- **Contact form** — submissions sent directly to email via Formsubmit

## 🧩 Services

| Service | Page | Animation |
|---------|------|-----------|
| Website & App Development | [`/webdev/`](/webdev) | Browser wireframe with animated dashed borders |
| Mobile App Development | [`/mobileapp/`](/mobileapp) | Phone mockup with 5 service icons + workflow pipeline |
| AI Automation | [`/aiml/`](/aiml) | 3-column n8n-style workflow (Triggers → AI Process → Actions) |
| System Integration | [`/cloud/`](/cloud) | Vertical pipeline layout (Sources → Integration Layer → Destinations) |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** (App Router) | Framework |
| **React 19** | UI library |
| **Tailwind CSS v4** | Styling |
| **Three.js** | 3D shader effects |
| **Canvas API** | Custom animated visualizations |
| **TypeScript** | Type safety |
| **Formsubmit** | Form-to-email |

## 📁 Structure

```
src/
├── app/           # Pages (App Router)
│   ├── Services/  # Services overview
│   ├── webdev/    # Website & App Development
│   ├── mobileapp/ # Mobile App Development
│   ├── aiml/      # AI Automation
│   ├── cloud/     # System Integration
│   ├── Work/      # Portfolio
│   ├── About/     # About us
│   └── Contact/   # Book a Free Demo
├── components/    # Reusable components
│   ├── Header/    # Navigation with mega menu
│   ├── Hero/      # Homepage hero
│   ├── *LayoutParticles.tsx  # Animated canvas components
│   └── ...
```

## 📞 Contact

- **Phone:** [+91 63921 39577](tel:+916392139577)
- **Email:** [karma.automation05@gmail.com](mailto:karma.automation05@gmail.com)
- **Office:** Plot No. 7, G.T.Road, near Gandhi Gram Road, Bangali Colony, Ramadevi, Kanpur, UP 208007

---

<div align="center">
  <sub>© 2026 Karma Automation. All rights reserved.</sub>
</div>
