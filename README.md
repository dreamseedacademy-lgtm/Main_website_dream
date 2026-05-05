# Dream Seed Academy (Static Website)

A modern, responsive **frontend-only** school website built with **HTML + CSS + JavaScript** (no backend).

## Features

- Multi-page static site: Home, About, Academics, Admissions, Gallery, Staff, Contact
- Mobile-first responsive layout
- Dark mode toggle (saved in `localStorage`)
- Smooth scroll + reveal animations
- Animated statistics counters (Home)
- Gallery lightbox (Gallery)
- SEO basics: titles, descriptions, Open Graph, sitemap, robots
- Contact form (frontend-only) using **Formspree** (recommended) or **mailto**

## Folder structure

```
DreamSeedAcademy_Website/
  assets/
    images/
    icons/
  css/
    styles.css
  js/
    main.js
    gallery.js
  index.html
  about.html
  academics.html
  admissions.html
  gallery.html
  staff.html
  contact.html
  sitemap.xml
  robots.txt
```

## Run locally

This is a static website. You can open `index.html` directly, but for best results (and to avoid some browser restrictions), run a local server.

### Option A: VS Code Live Server

1. Install the “Live Server” extension
2. Right-click `index.html` → **Open with Live Server**

### Option B: Python (if installed)

From this folder:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

### Option C: Node (if installed)

```bash
npx serve .
```

## Configure the contact form (Formspree)

In `contact.html`, replace:

- `https://formspree.io/f/yourFormId` with your Formspree endpoint.

If you prefer email-only, there’s also a **mailto** fallback link on the Contact page.

## Customize

- **Brand colors & typography**: `css/styles.css` (search for `:root`)
- **School details** (address/phone/email): each HTML page (search for `Dream Seed Academy`)
- **Images**: replace files in `assets/images/`

