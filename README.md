# 🎯 Life Dashboard

Your personal life operating system — a single pane of glass to track tasks, finances, health, and work.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier is perfect)

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/krisshivk/life-dashboard.git
   cd life-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Go to SQL Editor → New Query
   - Copy and paste the contents of `supabase-schema.sql`
   - Run the query to create all tables

4. **Configure environment variables**
   - In your Supabase project: Settings → API
   - Copy `Project URL` and `anon public key`
   - Update `.env.local` with your values:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_url_here
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
     ```

5. **Enable Email Auth (optional but recommended)**
   - In Supabase: Authentication → Providers
   - Enable Email provider
   - Create your first user account

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Features

### Phase 1 (Current)
- ✅ Task creation with subtasks
- ✅ Time estimates for every task
- ✅ Categories (Personal, Work, Health, Finance, etc.)
- ✅ Priority levels
- ✅ Status tracking
- ✅ Search and filter
- ✅ Dashboard with stats

### Coming Soon
- 📅 Timeline / Gantt view
- 💰 Finance tracking (RBC CSV + Interactive Brokers API)
- 🏃 Health integration (Apple Health)
- 💼 Work calendar sync
- 🔔 Smart notifications
- 🤖 AI-powered task parsing

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Hosting:** Vercel (recommended)

## 📁 Project Structure

```
life-dashboard/
├── src/
│   ├── app/           # Next.js app router pages
│   ├── components/    # Reusable UI components
│   ├── lib/          # Utilities (Supabase client)
│   └── types/        # TypeScript type definitions
├── public/           # Static assets
├── supabase-schema.sql  # Database schema
└── .env.local        # Environment variables (gitignored)
```

## 🎯 Roadmap

1. **Tasks + Timeline** ← You are here
2. **Notifications + Pester System**
3. **Finance Integration**
4. **Health Tracking**
5. **Work Pulse**
6. **AI Insights**

## 💡 Tips

- Break big tasks into smaller subtasks (30min - 2h chunks)
- Be honest with time estimates — the system learns from you
- Use categories to organize by life area
- Check your dashboard daily for the "morning briefing" feel

## 📝 License

MIT — this is your personal dashboard, use it however you want!
