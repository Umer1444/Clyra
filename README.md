# Clyra Website - Professional Portfolio & Client Portal

A modern Next.js website with authentication, client dashboard, and complete CMS integration.

---

## ⚠️ IMPORTANT: Fix "Failed to fetch" Error

If you're seeing **"Failed to fetch"** errors in the browser console, you need to set up Supabase first.

**👉 READ THIS FIRST**: [SETUP_SUPABASE.md](./SETUP_SUPABASE.md)

---

## 🚀 Quick Start

### 1. Set Up Supabase (REQUIRED)
Follow the complete guide in [SETUP_SUPABASE.md](./SETUP_SUPABASE.md):
- Create Supabase project
- Update `.env.local` with real credentials
- Run database migrations

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📚 Documentation

### Essential Guides
- **[SETUP_SUPABASE.md](./SETUP_SUPABASE.md)** - Fix database connection errors
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Complete feature overview
- **[TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md)** - Test all features before deployment
- **[SECURITY_AND_DEPLOYMENT.md](./SECURITY_AND_DEPLOYMENT.md)** - Deploy to production
- **[SEO_AUDIT_REPORT.md](./SEO_AUDIT_REPORT.md)** - SEO optimization status

### Database
- **[database/README.md](./database/README.md)** - Database schema documentation
- **[database/migrations/001_initial_schema.sql](./database/migrations/001_initial_schema.sql)** - Run this in Supabase SQL Editor

---

## ✨ Features Implemented

### 🔐 Authentication
- ✅ User signup with email verification
- ✅ Login/logout with session management
- ✅ Forgot password flow
- ✅ Password reset with token validation
- ✅ Protected routes (middleware)

### 📊 Dashboard
- ✅ User profile display
- ✅ Email verification status
- ✅ Projects management
- ✅ Deliverables with file downloads
- ✅ Real-time auth state updates

### 📝 Forms & Database
- ✅ Contact form with validation
- ✅ Call request popup (entry popup)
- ✅ Form submissions saved to Supabase
- ✅ Duplicate submission prevention
- ✅ Row Level Security (RLS) policies

### 🔍 SEO Optimization
- ✅ Dynamic sitemap.xml
- ✅ robots.txt
- ✅ Enhanced meta tags (Open Graph, Twitter Cards)
- ✅ Structured data (JSON-LD)
- ✅ Canonical URLs

### 🛡️ Security
- ✅ Row Level Security on all tables
- ✅ Security headers in middleware
- ✅ XSS prevention
- ✅ SQL injection prevention
- ✅ HTTPS ready

---

## 🏗️ Project Structure

```
clyra-site/
├── app/                        # Next.js App Router
│   ├── (pages)/               # Public pages
│   ├── dashboard/             # Protected dashboard
│   ├── login/                 # Authentication pages
│   ├── forgot-password/       # Password reset
│   ├── reset-password/        # Password reset form
│   ├── layout.tsx             # Root layout with SEO
│   └── sitemap.ts             # Dynamic sitemap
├── components/                 # React components
│   ├── layout/                # Navbar, Footer, etc.
│   ├── login/                 # Auth forms
│   ├── dashboard/             # Dashboard components
│   ├── contact/               # Contact form
│   └── ...
├── lib/                       # Utilities
│   ├── supabase.ts           # Browser Supabase client
│   └── supabase-server.ts    # Server Supabase client
├── database/                  # Database schemas & migrations
│   ├── migrations/           # SQL migration scripts
│   └── README.md             # Database documentation
├── public/                    # Static assets
│   └── robots.txt            # SEO robots file
├── .env.local                # Environment variables (update this!)
└── middleware.ts             # Auth & security middleware
```

---

## 🔧 Environment Variables

Create or update `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**⚠️ Don't have these?** Follow [SETUP_SUPABASE.md](./SETUP_SUPABASE.md)

---

## 🧪 Testing

Complete testing checklist: [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md)

### Quick Test
1. Visit `http://localhost:3000`
2. Click "Sign Up" → Create account
3. Check email for verification link
4. Login and access dashboard
5. Submit contact form
6. Verify submissions in Supabase

---

## 🚀 Deployment

Complete deployment guide: [SECURITY_AND_DEPLOYMENT.md](./SECURITY_AND_DEPLOYMENT.md)

### Quick Deploy to Vercel
```bash
npm install -g vercel
vercel login
vercel
```

**Before deploying**:
1. ✅ Run database migrations in Supabase
2. ✅ Set environment variables in Vercel
3. ✅ Update Supabase redirect URLs
4. ✅ Run complete testing checklist

---

## 📦 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

---

## 🐛 Troubleshooting

### "Failed to fetch" errors?
→ Read [SETUP_SUPABASE.md](./SETUP_SUPABASE.md)

### Authentication not working?
→ Check Supabase Auth settings and redirect URLs

### Forms not submitting?
→ Verify database migrations ran successfully

### RLS policy errors?
→ Check [database/README.md](./database/README.md)

---

## 📞 Support

- **Implementation Guide**: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- **Database Issues**: [database/README.md](./database/README.md)
- **Security Questions**: [SECURITY_AND_DEPLOYMENT.md](./SECURITY_AND_DEPLOYMENT.md)

---

## 📝 Development Commands

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Production build
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint

# Dependencies
npm audit            # Check vulnerabilities
npm update           # Update dependencies
```

---

## Learn More About Next.js

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
