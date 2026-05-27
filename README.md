# ⚡ BOLT Coaching Classes — Website

A modern, fully responsive single-page marketing site for **BOLT Coaching Classes**, Howrah.
_Strong Basics, Bright Future._

## Tech stack

| Concern    | Choice                          |
| ---------- | ------------------------------- |
| Framework  | React 19 + Vite                 |
| Styling    | Tailwind CSS v3 (custom tokens) |
| Animation  | Framer Motion                   |
| Icons      | lucide-react                    |
| Confetti   | canvas-confetti                 |
| Fonts      | Poppins (headings), Inter (body)|

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
├── App.jsx                 # composes all sections in order
├── index.css               # Tailwind layers + reusable utilities (.glass, .bolt-text, .form-input…)
├── data/content.js         # SINGLE SOURCE OF TRUTH — edit copy/faculty/testimonials here
└── components/
    ├── Navbar.jsx           # sticky nav, mobile drawer, pulsing "Admission Open" CTA
    ├── Hero.jsx             # animated lightning, parallax, floating subjects, enrolled badge
    ├── AdmissionsBanner.jsx # red marquee ribbon
    ├── Offerings.jsx        # "What We Offer" 3-card grid
    ├── Faculty.jsx          # 5 premium 3D flip cards
    ├── WhyUs.jsx            # 4-feature row on royal-blue band
    ├── Testimonials.jsx     # auto-rotating carousel + arrows/dots
    ├── AdmissionForm.jsx    # free-demo form with confetti on submit
    ├── Contact.jsx          # address, click-to-call, embedded Google Map
    ├── Footer.jsx           # brand, quick links, contact, socials
    ├── FloatingActions.jsx  # WhatsApp button + scroll-following Admission badge
    └── ui/                  # shared primitives: Button, BoltIcon, FadeIn, SectionHeading
```

## Editing content

All site copy lives in `src/data/content.js` — phone numbers, address, faculty list, offerings,
testimonials and form dropdown options. Components are presentational, so changing text never
requires touching JSX.

## Customising the brand

Design tokens (colors, fonts, shadows, keyframes) are defined in `tailwind.config.js`:

- `royal` — Deep Royal Blue (#0B1E5B)
- `bolt` — Electric Yellow (#FFD600)
- `crimson` — Crimson Red (#E63946)
- `mist` — Soft off-white background (#FAFBFF)
- `ink` — Charcoal body text (#1A1A2E)

## Notes / next steps

- **Form submission** is currently front-end only (fires confetti + success state). Wire
  `handleSubmit` in `src/components/AdmissionForm.jsx` to your backend, a Google Form, or a
  service like Formspree.
- **Faculty photos** use gradient initial-avatars as placeholders. Swap in real circular photos
  in `src/components/Faculty.jsx` when available.
- **Social links** in the footer point to `#` — replace with real profile URLs.
- The site respects `prefers-reduced-motion` for accessibility.
