
# Waitlist Landing Page

A single-page, high-converting email collection page for mobile app waitlists.

<img width="1383" height="809" alt="mockup" src="https://github.com/user-attachments/assets/4c36ba32-1401-4915-bf00-e7ee11761756" />

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment file and add your Supabase credentials
cp .env.example .env

# Start dev server
npm run dev
```

## Setting Up Email Storage (Supabase)

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** and paste the contents of `supabase-schema.sql`, then run it
4. Go to **Project Settings > API** and copy your `Project URL` and `anon public` key
5. Paste them into `.env`:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

## Deploy for Free

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new). Set the two `VITE_SUPABASE_*` environment variables in the Vercel dashboard.

### Netlify

```bash
npm run build
npx netlify deploy --prod
```

Set the two `VITE_SUPABASE_*` environment variables in Netlify's site settings.

### Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist
```

Set the two `VITE_SUPABASE_*` environment variables in the Cloudflare dashboard.

## How to Swap to a Different App

Everything app-specific lives in a single file: **`src/config.js`**.

Change these fields:

| Field | What to change |
|---|---|
| `app.name` | Your app's name |
| `app.tagline` | Bold headline |
| `app.description` | Sub-headline |
| `app.copyright` | Copyright text |
| `colors.primary` | Button/accent color (hex) |
| `email.placeholder` | Email input placeholder |
| `email.buttonText` | CTA button text |
| `email.successMessage` | Post-submission message |
| `email.trustText` | Privacy reassurance text |
| `social` | Array of `{ name, url }` objects |
| `features` | Array of `{ title, description, milestone }` |
| `tabletUI.libraryTitle` | Mockup library title |
| `tabletUI.quickActions` | Quick action pills |
| `tabletUI.recentUpdates` | Feed items in mockup |

## Project Structure

```
├── index.html              # HTML entry point
├── package.json
├── postcss.config.js
├── tailwind.config.js      # Tailwind theme (gold, charcoal colors)
├── vite.config.js
├── .env.example            # Supabase env template
├── supabase-schema.sql     # Database schema
└── src/
    ├── main.jsx            # React entry
    ├── index.css           # Tailwind base + custom animations
    ├── config.js           # ← All app-specific content
    ├── App.jsx             # Root layout
    ├── supabase/
    │   └── client.js       # Supabase client + email insert
    └── components/
        ├── Hero.jsx        # Left column
        ├── DeviceMockup.jsx# Right column (tablet, phone, notifications)
        ├── EmailForm.jsx   # Form with validation + submission
        ├── Accordion.jsx   # Reusable accordion
        ├── ThemeToggle.jsx # Dark/light mode toggle
        └── SocialIcons.jsx # SVG social icons
```

## Features

- Responsive two-column layout (stacks on mobile)
- Functional email collection via Supabase (free tier)
- Dark/light mode toggle with persistence
- Tablet + smartphone CSS mockups
- "Upcoming Features" accordion
- Floating notification animations
- Scroll-triggered fade-in animations
- Basic email validation
- Clean, light-grey / charcoal theme with gold accent
