# Nisarg Limbachiya — Portfolio

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, and **Supabase** (read-only public view).

## Features

- **Dark & Light Theme** with saved preference
- **Typing Hero Animation** and smooth scroll-reveal transitions (respects `prefers-reduced-motion`)
- **Projects Showcase** with category filters, live search, cover screenshots, and smooth detail modal
- **LinkedIn-Style Milestones Feed** with type filters, hashtags, links, and image lightbox
- **Grouped Technical Skills** & **Education Timeline**
- **Live Resume Preview & Download** (supports direct PDF download + clean A4 print-to-PDF)
- **Minimal Contact Section** with one-click email copy, GitHub, and LinkedIn links
- **Live Supabase Integration** — public visitors read directly from Supabase PostgreSQL & Storage

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, CSS3, Lucide Icons
- **Data & Media:** Supabase (PostgreSQL + Storage with Row Level Security)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```

3. Run the SQL schema inside `supabase/schema.sql` in your **Supabase Dashboard → SQL Editor** to create the `portfolio` table, RLS policies, and `portfolio-media` Storage bucket.

4. Start the development server:
   ```bash
   npm run dev
   ```

## Build & Deploy

```bash
npm run build
```

Built output is generated in `dist/` (configured with `base: '/Portfolio/'` for GitHub Pages).

> **Note:** Private admin/editing tools and `.env` secrets are excluded from version control via `.gitignore`.
