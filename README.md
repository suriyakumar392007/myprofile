# Suriya.Dev — Personal Developer Portfolio

A modern, multi-page, responsive personal developer portfolio built purely with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frontend frameworks).

## Features

- **Dark Developer Theme (Default) + Light Mode Toggle**: Persisted via `localStorage` across all 9 pages.
- **Floating Glassmorphism Navbar**: Consistent navigation with active page indicator and animated mobile hamburger menu.
- **Home Page Hero**: Circular neon-blue framed profile photo, animated typing titles, Contact CTA, and social icons (no resume download button).
- **Editable Placeholders**: Personal details, education, experience, certifications, and skills start as editable placeholders with zero fabricated credentials.
- **Interactive Skills & Projects Management**: Edit skill proficiency levels and manually add/edit/remove projects in-browser (`localStorage`) or permanently in `js/script.js` (no GitHub API used).
- **Contact Form Validation**: Client-side JavaScript validation with an explicit notice that real email delivery requires a backend or form service.
- **Demo Visitor Counter**: Browser-local visit counter (`localStorage`) with an honest note explaining shared counts require a backend/analytics service.
- **Accessibility & UX**: Reduced-motion support (`prefers-reduced-motion`), scroll progress bar, Back-to-Top button, image error fallbacks, and normal browser cursor.

## Folder Structure

```text
Suriya-Portfolio/
├── index.html
├── about.html
├── education.html
├── skills.html
├── projects.html
├── certifications.html
├── experience.html
├── services.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   ├── project1.png
│   ├── project2.png
│   ├── project3.png
│   └── cert-placeholder.svg
└── README.md
```

## Customization Guide

1. **Personal Information**: Search for `[Edit` or `placeholder-tag` across `index.html`, `about.html`, `education.html`, `experience.html`, and `contact.html` and replace with your own verified details.
2. **Profile & Project Screenshots**: Replace `images/profile.jpg`, `images/project1.png`, `images/project2.png`, and `images/project3.png` with your own images (keep the same filenames or update paths in `js/script.js`).
3. **Skills & Projects Permanently in Code**: Edit `DEFAULT_SKILLS` and `DEFAULT_PROJECTS` at the top of `js/script.js`.
4. **Social Media Links**: Update the GitHub, LinkedIn, and Instagram URLs in `index.html` and `contact.html`.
5. **Run Locally**: Open `Suriya-Portfolio` in VS Code and start **Live Server** on `index.html`.
