# NeoBank - Next.js 15 Banking Application

A modern, production-ready banking application built with Next.js 15, TypeScript, and Tailwind CSS. Features a stunning dark theme with glassmorphism effects, 3D card animations, and real-time analytics.

## 🚀 Features

- ✅ **Next.js 15** with App Router and React Server Components
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS v4** for styling
- ✅ **Framer Motion** for smooth animations
- ✅ **Recharts** for financial analytics
- ✅ **Drizzle ORM** with Neon PostgreSQL (configured, not connected)
- ✅ **NextAuth.js v5** ready for authentication
- ✅ **Responsive Design** - Mobile, tablet, and desktop
- ✅ **Dark Theme** with glassmorphism panels
- ✅ **3D Credit Card** with mouse tilt effects
- ✅ **Interactive Charts** for spending analytics
- ✅ **Transaction Management** with search and filtering

## 📦 Tech Stack

### Core
- **Framework**: Next.js 15.1.1
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with Lucide icons

### Animation & Visualization
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

### Database & Auth (Ready to Configure)
- **Database**: Neon PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: NextAuth.js v5
- **Validation**: Zod
- **Forms**: React Hook Form

## 🏗️ Project Structure

```
neobank-nextjs/
├── app/
│   ├── (dashboard)/          # Protected dashboard routes
│   │   ├── layout.tsx        # Dashboard shell with sidebar
│   │   ├── page.tsx          # Overview page
│   │   ├── cards/            # Card management
│   │   └── transactions/     # Transaction history
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── dashboard/            # Dashboard components
│   ├── cards/                # Card components
│   └── transactions/         # Transaction components
├── lib/
│   ├── db/                   # Database configuration
│   └── utils.ts              # Utility functions
├── hooks/                    # Custom React hooks
├── types/                    # TypeScript types
└── drizzle.config.ts         # Drizzle ORM config
```

## 🚀 Getting Started

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
DATABASE_URL="your-neon-postgresql-url"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

## 📱 Pages

- **Overview** (`/`) - Balance, 3D card, analytics, recent transactions
- **Cards** (`/cards`) - Card management and controls
- **Transactions** (`/transactions`) - Full transaction history

## 🎨 Design Features

- Glassmorphism panels
- 3D card tilt effects
- Smooth animations
- Dark theme
- Responsive design

## 🗄️ Database Setup (Next Steps)

1. Create a Neon PostgreSQL database at [neon.tech](https://neon.tech)
2. Update `.env.local` with your database URL
3. Run migrations:
```bash
npm run db:generate
npm run db:push
```

## 🔐 Authentication (Next Steps)

Configure NextAuth.js for magic link authentication with MFA support.

## 🚀 Deployment

Deploy to Vercel:
1. Push to GitHub
2. Import in Vercel
3. Configure environment variables
4. Deploy

## 📝 Migration Notes

Migrated from single-file HTML to production-ready Next.js 15 application with:
- Component-based architecture
- Type safety
- Server-side rendering
- Optimized performance

## 📄 License

MIT License
