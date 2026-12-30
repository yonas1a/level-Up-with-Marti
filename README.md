# Level Up with Marti

Multi-page React + Vite website for **Level Up with Marti**, configured for one-click deployment on **Vercel**.

## Routes
- `/` — Home (*My Story*, *Today*, mission, and program selector)
- `/english` — Speak English With Confidence
- `/life-in-the-us` — Build a Successful Life Here
- `/business` — Build a Business That Grows

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to Vercel
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite** (`npm run build` → `dist`), and `vercel.json` handles SPA route rewrites for `/english`, `/life-in-the-us`, and `/business`.

## Placeholders to Replace
- **Marti's photo:** `src/pages/HomePage.jsx` (`Your photo` placeholder)
- **Contact email:** `[CONTACT EMAIL]` in `src/components/Footer.jsx` and `src/components/InquiryModal.jsx`
- **Brightstar URL:** *Visit Brightstar* button in `src/pages/BusinessPage.jsx`
- **Checkout / form endpoint:** `handleSubmit` in `src/components/InquiryModal.jsx`
