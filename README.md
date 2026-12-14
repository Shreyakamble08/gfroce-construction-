# G-FORCE website – Shirsath Engineering Services Pvt. Ltd.

## Preview on your computer
The header and footer are loaded from `components/` with JavaScript, and browsers block that for files opened by double-click. Use a local server:
- Windows: double-click `START-PREVIEW.bat` (needs Python), or
- VS Code: install "Live Server", right-click `index.html` > Open with Live Server, or
- Terminal in this folder: `python -m http.server 8000`, then open http://localhost:8000

On normal web hosting (cPanel, Netlify, etc.) upload everything inside this folder; nothing else is needed.
If you double-click a page instead, a simple fallback menu appears in place of the header and footer.

## Editing
| What | Where |
|---|---|
| Header / menu | components/header.html (HTML, CSS, JS together) |
| Footer | components/footer.html |
| Service categories and overlay text | assets/data/*.js |
| Projects (add real ones) | top of assets/js/projects.js |
| Colours, animations, layout | assets/css/style.css |
| Images | assets/images/ (replace a file, keep its name) |

Page text is directly inside each .html file.

`assets/css/tailwind.css` is pre-built. If you add new Tailwind classes, rebuild it:
`npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o assets/css/tailwind.css --minify`

## Before going live
1. Confirm the Vision and Mission wording on about.html (taken from the design reference).
2. Confirm every name in the client list, and permission to publish it (index.html and projects.html).
3. Confirm the seven "additional" precast products (listed as "Suggested" in your PDF) are actually offered.
4. Confirm authorisation for the solar brands named on solar-systems.html.
5. Replace the placeholder images with your own site and product photographs.
6. Add real projects in assets/js/projects.js.
7. Change the `og:image` tags to full URLs (https://your-domain/...) once the domain is known.
8. Check both Google Maps pins; they are searches by address.
