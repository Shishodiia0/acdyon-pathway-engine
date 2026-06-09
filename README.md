# 🎓 AcdyOn — Academic Pathway Recommendation Engine

An AI-powered web application that recommends academic pathways (Certification Program, DBA, PhD, or Honorary Doctorate) based on your profile.

## 🚀 Live Demo
> _Add your Vercel URL here after deployment_

## 📁 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Vanilla CSS (custom design system) |
| Database | Supabase (PostgreSQL) |
| Recommendation | Rules-based engine (no paid APIs) |
| Deployment | Vercel |

## 🏗 Architecture

```
User → Next.js App (Vercel)
           ├── / (Profile form, 3 steps)
           ├── /result (Recommendation display)
           └── /submissions (Admin view)
           │
           ↓
     API Routes (/api/recommend, /api/submissions)
           │
           ↓
     Supabase PostgreSQL
```

## ⚡ Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd acdyon
npm install
```

### 2. Set up Supabase
1. Go to [supabase.com](https://supabase.com) and create a free project
2. Open **SQL Editor** and run the contents of `supabase-schema.sql`
3. Go to **Settings → API** and copy your Project URL and anon key

### 3. Configure Environment
```bash
cp .env.local.example .env.local
```
Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## 🚢 Deploy to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "feat: initial AcdyOn build"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your GitHub repo

3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Click **Deploy** — done! 🎉

## 🧠 Recommendation Logic

The rules-based engine uses a weighted decision matrix:

| Condition | Recommendation |
|---|---|
| < 2 yrs experience OR no degree | Certification Program |
| Research/academic career goal | PhD |
| 2–7 yrs + bachelor's + business goal | DBA |
| 10+ yrs + leadership goal OR strong academics | Honorary Doctorate |
| Master's+ with 3+ yrs experience | PhD |

## 📊 Pages

- **`/`** — 3-step profile form with real-time validation
- **`/result`** — Animated recommendation with next steps
- **`/submissions`** — Admin table with search and filter

## 🎯 Features

- ✅ Multi-step form with inline validation
- ✅ Rules-based recommendation engine
- ✅ Supabase PostgreSQL persistence
- ✅ Admin dashboard at `/submissions`
- ✅ Mobile-responsive design
- ✅ Dark glassmorphism UI
- ✅ Loading states + skeleton loaders
- ✅ Copy-to-clipboard for recommendations
- ✅ Search and filter on submissions
- ✅ SEO-optimised metadata
- ✅ Error handling throughout

## 📝 License

MIT
