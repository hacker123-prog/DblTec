# DBL Tech — Demo Website

A polished, animated 3D company site (8 pages) built with plain HTML, CSS and JavaScript, plus Three.js (r128) loaded from a CDN. It is a fictional concept site created for a university exhibition; the case studies, statistics, contact details and social links are illustrative placeholders.

## Run locally

No build step is required.

1. Open `index.html` directly in a modern browser, or serve the folder with any static server:
   ```sh
   npx serve .
   # or
   node -e "const h=require('http'),f=require('fs'),p=require('path');const r='.';h.createServer((a,b)=>{let x=p.join(r,a.url==='/'?'index.html':a.url);f.readFile(x,(e,d)=>{if(e){b.writeHead(404);b.end();return;}b.writeHead(200,{'Content-Type':'text/html'});b.end(d);});}).listen(4173,()=>console.log('http://localhost:4173'))"
   ```
2. Visit `http://localhost:4173`.

An internet connection is needed at runtime for Three.js and the Google Fonts (Bricolage Grotesque + Instrument Sans).

## File layout

Eight pages share one `style.css` and one `script.js`. Every nav link opens its own page.

- `index.html` — Home: hero, 3D service hub, links to every page.
- `about.html` — About us: story, values, team.
- `services.html` — All eight services (click a card for the details panel).
- `process.html` — How we work: four steps and FAQ.
- `why.html` — Why DBL Tech: figures and promises.
- `work.html` — Sample projects (click for the case-study modal).
- `testimonials.html` — Client testimonials.
- `contact.html` — Quote form. `contact.html?service=web` preselects a service.
- `style.css` — all styling, variables, responsive + reduced-motion rules.
- `script.js` — content data, interactions, Three.js hub, main render loop. Every feature checks that its elements exist, so the same file runs on all pages.
- `README.md` — this file.

Only `index.html` loads Three.js and the page-load intro. The nav links, footer and cursor markup are repeated in each page, so edit them in every file when you add or rename a page.

## Liquid glass theme

This version restyles surfaces as liquid glass (translucent panels, strong blur, specular edges, vivid colour behind the glass). Colours, fonts, layout and every animation are unchanged. The theme is one block at the end of `style.css` headed `LIQUID GLASS THEME`; delete it to return to the original dark look.

## Added in the multi-page version

- Cursor light: a wide, soft spotlight follows the pointer, plus a ring of light on every click.
- Scroll progress bar at the top of every page.
- Fade transition between pages, tilt and light-follow on cards, animated FAQ.
- Theme, colours, fonts and the hero headline are unchanged.

## Editing content

### Brand & text

- Company name, tagline, eyebrow status and hero copy live in `index.html` (hero section).
- Page headings and the footer are in each page's own file.
- The hero headline must stay exactly `Everything tech. One team.` (it is split across two lines in the markup).
- Service titles, descriptions, bullets and case-study content are defined as data arrays near the top of `script.js` (`services` and `workItems`). Edit the arrays; the grid, hub nodes, side panel and contact chips are generated from them.

### Services

Add or remove entries in the `services` array in `script.js`. Each entry needs `id`, `title`, `icon` (key from the `icons` map), `description` (two sentences) and `bullets` (three items). The `icons` map holds inline SVG strings; add a new icon there for a new service. The hub orbit layout automatically distributes nodes across the rings.

### Colors & theme

All colors are CSS variables in `:root` at the top of `style.css`:

- `--ink` / `--ink-soft` — near-black warm background.
- `--amber`, `--coral`, `--mint` — accent palette.
- `--text`, `--muted` — typography colors.

The accent gradient is `--grad-accent`. The three drifting blobs use `--amber`, `--coral` and `--teal`.

### Placeholders to replace before going live

- Company email: `hello@dbltech.example` in `contact.html`.
- Social links: `href="#"` anchors with `data-placeholder` in `contact.html` — point them at real profiles.
- Case studies: names, stats and outcomes in the `workItems` array are illustrative.
- Statistics in `why.html`, the team on `about.html` and the quotes on `testimonials.html` are illustrative sample content; the section includes the note "Illustrative figures for this exhibition concept."
- The contact form is a demo: it shows a success state but sends nothing and stores nothing.

## Deploy

### Netlify

1. Drag-and-drop the folder onto Netlify Drop, or connect the repository.
2. No build command and no publish directory override needed (publish root).
3. Ensure the site is served over HTTPS so the CDN assets load.

### GitHub Pages

1. Push the folder contents to a repository.
2. In repository settings, enable Pages from the `main` branch / root.
3. The site is available at `https://<user>.github.io/<repo>/`.

No server-side code is used, so any static host works.

## Accessibility & performance notes

- The 3D canvas is `aria-hidden`; all service nodes are real `<button>` elements with `aria-label`s, keyboard focusable.
- Side panel and work modal are manual dialogs (`role="dialog"`, `aria-modal`) with focus move/restore and Escape handling.
- Visible focus rings, labelled form fields, skip link.
- `prefers-reduced-motion`: intro, parallax, auto-rotation and scroll reveals are disabled; camera moves are instant.
- WebGL fallback: if WebGL is unavailable, the canvas is hidden, a static gradient hero is shown and the service grid still works.
- Coarse pointers (touch): drag inertia, tilt, magnetic buttons and the custom cursor are disabled; taps still work.
- Performance: DPR capped at 2, render loop pauses when the tab is hidden, dust count reduced on mobile.
- All motion animates only `transform` and `opacity`.

## Browser support

Modern Chromium, Firefox and Safari with WebGL. Tested at 360–1920 px widths.
