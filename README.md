# Archana Vhandre — Developer Portfolio

A premium, responsive developer portfolio built with **HTML5, CSS3 and vanilla JavaScript only** — no frameworks, no libraries.

## 🚀 Live Preview
Open `index.html` in any modern browser, or serve the folder with a static server (recommended so the resume download and smooth scroll behave exactly as in production):

```bash
npx serve .
# or
python3 -m http.server 5500
```

## 📁 Project Structure

```
portfolio/
│
├── index.html          # All markup, semantic + commented sections
├── style.css            # Design tokens, components, sections, responsive rules
├── script.js             # Loader, navbar, reveal animations, filters, modal, theme toggle
│
├── assets/
│     ├── images/         # Add project screenshots / illustrations here
│     ├── icons/          # Add any custom icon assets here
│     └── resume.pdf       # Replace with your real resume
│
└── README.md
```

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0F172A` |
| Secondary Background | `#111827` |
| Card | `rgba(255,255,255,0.05)` |
| Primary Accent | `#2563EB` |
| Secondary Accent | `#0EA5E9` |
| Highlight | `#38BDF8` |
| Text | `#FFFFFF` |
| Secondary Text | `#CBD5E1` |
| Border | `rgba(255,255,255,.08)` |

**Fonts:** [Outfit](https://fonts.google.com/specimen/Outfit) (display) + [Poppins](https://fonts.google.com/specimen/Poppins) (body), loaded via Google Fonts in `index.html`.

## ✨ Features

- One-time animated loading screen (typing effect + name reveal)
- Sticky glass navbar with scroll-darkening and active-link indicator
- Hero section with an animated SVG developer illustration (no photo) and floating particles
- Scroll-triggered fade/scale reveal animations (`IntersectionObserver`)
- Animated skill progress bars and counters
- "Currently Learning" section + "My Learning Journey" roadmap
- Featured Projects with category filters, live search, tilt hover, and a details modal
- Vertical education timeline
- Achievements, Certificates, Coding Profiles and Testimonials sections
- Soft skills as pill tags
- Light / Dark theme toggle (Dark is default, preference saved in `localStorage`)
- Scroll progress bar, cursor glow, ripple buttons, back-to-top button
- Fully responsive: desktop, laptop, tablet, mobile
- Respects `prefers-reduced-motion`; visible keyboard focus states throughout

## 🛠 Customizing

1. **Content** — All copy lives directly in `index.html`, grouped into clearly commented `<section>` blocks (Hero, About, Skills, Projects, Education, Internship, Achievements, Certificates, Coding Profiles, Testimonials, Contact).
2. **Colors / fonts / spacing** — Edit the CSS custom properties at the top of `style.css` under `:root`.
3. **Projects** — Duplicate a `.project-card` block inside `#projectsGrid`; update `data-category` (`web`, `java`, `php`, `frontend`) so filters keep working.
4. **Skills** — Duplicate a `.skill-card` and set `data-progress` (0–100) on the `.progress__bar`.
5. **Resume** — Replace `assets/resume.pdf` with your actual resume (same filename, so all "Download Resume" buttons keep working).
6. **Social links** — Update the `href` values on the GitHub / LinkedIn / LeetCode / email icons in the Hero and Contact sections.

## 📱 Browser Support
Latest versions of Chrome, Edge, Firefox and Safari. Uses `backdrop-filter`, CSS custom properties, and `IntersectionObserver` — all broadly supported in modern browsers.

---
Designed & developed by Archana Vhandre · © 2026
