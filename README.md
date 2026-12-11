# Victor Blanco Prints

A gallery of hand-made woodblock prints of tree rings. All prints are available in different colours and on any paper you might like: enquiries go through the contact form.

Built with React, Vite and styled-components and deployed on Netlify.

## Develop

```sh
npm install
npm run dev      # local dev server
npm run lint
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Content

- Prints: `src/screens/home/Prints.jsx`, with images in `src/assets/prints/`. Use 680 × 900 px JPGs. AVIF, WebP and smaller sizes are generated at build time.

## Netlify settings

- **Contact form:** handled by Netlify Forms. The static copy in `index.html` must have the same field names as `src/screens/contact/Form.jsx`.
- **Google Analytics:** set `VITE_GA_ID` (for example `G-XXXXXXXXXX`) in the site's environment variables. It loads only after a visitor accepts cookies.
- **SEO:** the canonical link, Open Graph URLs and `sitemap.xml` are built from Netlify's `URL` variable.
