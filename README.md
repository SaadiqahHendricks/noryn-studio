# NORYN STUDIO website

Responsive multi-page HTML, CSS and JavaScript website for NORYN STUDIO.

## Pages
- `index.html` — homepage
- `about.html` — studio story and approach
- `services.html` — service descriptions
- `work.html` — portfolio landing page
- `contact.html` — Netlify enquiry form
- `success.html` — form success page

## Assets
- `assets/css/style.css` — responsive editorial visual system
- `assets/js/main.js` — navigation, reveal motion and lightweight hero parallax
- `assets/icons/` — existing favicon and brand mark

## Preview locally
Open `index.html` in a browser. For a better local development experience, use VS Code with the Live Server extension.

## Netlify enquiry form
The contact form remains configured for Netlify Forms (`data-netlify="true"`) and redirects to `success.html` after submission. After deployment, confirm form detection in the Netlify dashboard and check that email notifications are configured for the intended recipients.

## Notes
- No build tools or database are required.
- Google Fonts and existing Unsplash images are externally loaded and require an internet connection.
- SEO metadata, canonical URLs, structured data, robots.txt, sitemap.xml, Netlify redirects and security headers have been retained from the supplied project.
- The portfolio page intentionally contains an open space for future work; the previous concept project has been removed.
