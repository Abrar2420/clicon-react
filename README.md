# Clicon React

HTML/Tailwind eCommerce homepage converted to React + Tailwind CSS v4.

## Setup

```bash
npm install
npm run dev
```

## Images

Copy your images folder into `public/`:

```
public/
└── images/
    └── home/
        ├── banner_logo.png
        ├── logo.png
        ├── hero1.png
        └── ...
```

Your original project had images at `src/images/home/`. In Vite, static assets
go in `public/` so they can be referenced as `/images/home/filename.png`.

## Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css                          # All Tailwind v4 theme + custom classes
├── components/
│   ├── common/
│   │   ├── Header/
│   │   │   ├── Banner.jsx             # Dismissible banner (useState)
│   │   │   ├── NavTop.jsx
│   │   │   ├── NavMiddle.jsx
│   │   │   ├── NavBottom.jsx
│   │   │   └── Header.jsx
│   │   └── Footer/
│   │       └── Footer.jsx
│   └── home/
│       ├── HeroSection.jsx
│       ├── FeaturesSection.jsx
│       ├── CategorySection.jsx
│       ├── FeaturedProductsSection.jsx
│       ├── BannerSection.jsx
│       ├── ProductsSection.jsx
│       └── NewsletterSection.jsx
└── pages/
    └── Home.jsx
```

## Tailwind v4 vs v3

- No `tailwind.config.js` — colors and fonts live in `@theme {}` in `index.css`
- No `postcss.config.js` — Tailwind runs as a Vite plugin
- All utility classes are identical to v3
