# Vyom Technology

Company website for **Vyom Technology** — a full-stack web development studio built around the brand idea *"Software with no ceiling."*

## Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with CSS custom properties in `src/app/globals.css`
- **Typography:** `Space Grotesk` (500, 600, 700) and `Inter` (400, 500, 600) via `next/font/google`
- **Visuals:** Pure CSS and inline SVG (no external image assets or animation libraries)

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts   # POST handler with validation & server logging
│   ├── globals.css            # Design tokens, orbit/marquee motion & reduced-motion rules
│   ├── layout.tsx             # Fonts, page metadata & Open Graph tags
│   └── page.tsx               # Single-page composition
├── components/
│   ├── ContactSection.tsx     # Contact details & interactive form
│   ├── Footer.tsx             # Site footer
│   ├── HeroSection.tsx        # Top navigation, headline & animated concentric orbit SVG
│   ├── Logo.tsx               # Horizon circle SVG mark + wordmark
│   ├── ProcessSection.tsx     # 5-stage delivery timeline
│   ├── ServicesSection.tsx    # Staggered bento grid of studio capabilities
│   ├── TechStrip.tsx          # Seamless horizontal marquee of core technologies
│   └── WorkSection.tsx        # Selected work cards with CSS-block UI previews
└── data/
    ├── content.ts             # All site copy and configuration
    └── projects.ts            # Selected work project placeholders
```

## Customization Before Launch

Replace bracketed `[PLACEHOLDER]` copy in:

- `src/data/content.ts` (`[YOUR REPLY TIME]`, `[YOUR_EMAIL@VYOMTECH.COM]`, `[YOUR PHONE NUMBER]`)
- `src/data/projects.ts` (client names, project titles, descriptions, and stack items)
- `src/app/api/contact/route.ts` (connect your preferred email provider at the `TODO` comment and update the reply-time message)

## Running Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification

Run linting and a production build check:

```bash
npm run lint
npm run build
```

## Deploying

### Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel; Next.js is detected automatically.
3. Add any email provider environment variables once you wire up `src/app/api/contact/route.ts`.
4. Deploy.

### Node.js / Docker Host

```bash
npm run build
npm run start
```

The app serves on port `3000` by default (`PORT` environment variable supported).
