# True Vine Primary School — Website

A React + Tailwind CSS website for True Vine Primary School. Colors: blue, white, and wine.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

This outputs static files to `dist/`, which you can deploy anywhere (Netlify, Vercel, GitHub Pages, your own host).

## Adding your logo and photos

All images are currently dashed placeholder boxes so the layout is ready to go. Drop your files into `public/images/` and swap them in:

1. **Logo** — add `public/images/logo.png`, then in `src/components/Logo.jsx` and `src/components/Footer.jsx` replace the placeholder `<div>LOGO</div>` with:
   ```jsx
   <img src="/images/logo.png" alt="True Vine Primary School logo" className="w-12 h-12 object-contain" />
   ```

2. **Hero image** — add `public/images/hero.jpg`, then in `src/components/Hero.jsx` replace the `<ImagePlaceholder ... />` with an `<img>` tag pointing to it.

3. **About section photos** — add `public/images/about-1.jpg`, `about-2.jpg`, `about-3.jpg` and swap the three `<ImagePlaceholder />` calls in `src/components/About.jsx`.

4. **News/event photos** — add photos per article in `src/components/News.jsx` (the `news` array), and swap the `<ImagePlaceholder />` inside the card markup for an `<img>`.

5. **Gallery photos** — add `public/images/gallery-1.jpg` through `gallery-4.jpg` and swap the four `<ImagePlaceholder />` calls in `src/components/Gallery.jsx`.

Every placeholder is the same reusable `ImagePlaceholder` component (`src/components/ImagePlaceholder.jsx`), so the visual style stays consistent until you're ready to replace each one.

## Editing content

All text content (school stats, programs, news items, testimonials, contact details) lives directly inside each component file in `src/components/`, as plain JS arrays/objects near the top of the file — easy to find and edit without touching the markup.

## Structure

```
src/
  components/
    Navbar.jsx        sticky nav + mobile menu
    Hero.jsx           hero banner + stats
    About.jsx          about section + image grid
    Academics.jsx      programs grid
    News.jsx            news & events cards
    Gallery.jsx          photo gallery grid
    Testimonials.jsx     parent quotes
    AdmissionsCTA.jsx    admissions call-to-action band
    Contact.jsx           contact details + working form (logs to console — wire up to a backend/email service)
    Footer.jsx             footer
    Logo.jsx                logo + school name lockup
    ImagePlaceholder.jsx  reusable placeholder box
  App.jsx               assembles all sections
  main.jsx               React entry point
  index.css              Tailwind imports
tailwind.config.js      blue + wine color palette
```

## Colors

Defined as Tailwind theme colors in `tailwind.config.js`:
- `blue-50` through `blue-900` (primary brand blue)
- `wine-50` through `wine-900` (accent wine/burgundy)

Use them anywhere via `bg-blue-500`, `text-wine-500`, `border-blue-200`, etc.
