# ⚡ Next.js Starter Kit

A production-ready Next.js 14 App Router starter with TypeScript, Tailwind CSS, dual database support (Supabase + MySQL), NextAuth.js, and Custom JWT authentication.

![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)
![NextAuth](https://img.shields.io/badge/NextAuth-4-purple)
![Supabase](https://img.shields.io/badge/Supabase-2-3ECF8E?logo=supabase)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql)

---

## ✨ Features

- ⚡ **Next.js 14 App Router** — Server Components, layouts, route groups
- 🔷 **TypeScript 5** — strict mode, fully typed including Next.js types
- 🎨 **Tailwind CSS 3** — utility-first with custom tokens
- 🛡️ **NextAuth.js 4** — Credentials + Google + GitHub OAuth
- 🔐 **Custom JWT** — access + refresh tokens for API/mobile clients
- 🐘 **Supabase** — Postgres + RLS policies + typed queries
- 🐬 **MySQL** — connection pool with typed `query()` / `execute()` helpers
- 🔀 **DB Toggle** — switch between Supabase and MySQL via one env var
- 🚦 **Middleware** — server-side route protection + role-based access
- 🐻 **Zustand** — lightweight client state management
- 📡 **Axios** — with automatic token refresh on 401

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/                  # Route group — no shared layout
│   │   ├── login/page.tsx       # Login with NextAuth + OAuth
│   │   └── register/page.tsx    # Registration with custom JWT API
│   ├── (dashboard)/             # Route group — DashboardLayout wraps these
│   │   ├── dashboard/page.tsx   # Overview (Server Component)
│   │   └── profile/page.tsx     # Profile (Server Component)
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/   # NextAuth catch-all handler
│   │   │   ├── login/           # Custom JWT login
│   │   │   ├── register/        # Custom JWT register
│   │   │   ├── refresh/         # Token refresh
│   │   │   └── me/              # Get current user (JWT protected)
│   │   └── users/               # Example resource API
│   ├── layout.tsx               # Root layout + SessionProvider
│   ├── providers.tsx            # Client-side providers
│   └── globals.css
├── components/
│   ├── layout/
│   │   └── DashboardNav.tsx     # Sidebar with signOut
│   └── ui/                      # Shared UI components
├── lib/
│   ├── auth/
│   │   ├── nextauth.ts          # NextAuth config (providers, callbacks)
│   │   └── jwt.ts               # sign/verify/decode JWT tokens
│   ├── db/
│   │   ├── index.ts             # Unified DB interface (toggle here)
│   │   ├── supabase.ts          # Supabase client + admin client
│   │   └── mysql.ts             # MySQL pool + query/execute helpers
│   └── axios.ts                 # Axios client with interceptors
├── middleware.ts                 # Route guards + role checks
├── store/index.ts               # Zustand stores (JWT + UI)
├── types/index.ts               # Shared TypeScript types
└── utils/
    ├── api.ts                   # NextResponse helpers
    └── index.ts                 # cn, formatDate, getInitials…
schema.sql                       # MySQL database schema
schema.supabase.sql              # Supabase schema + RLS policies
```

---

## 🚀 Getting Started

### 1. Clone & install

```bash
git clone https://github.com/your-username/nextjs-starter-kit.git
cd nextjs-starter-kit
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Fill in your values:

```env
# Required
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-32-char-secret-here

# Choose your database
DB_PROVIDER=supabase   # or mysql

# If using Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

# If using MySQL
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=...
MYSQL_DATABASE=nextjs_starter

# Custom JWT (for API clients)
JWT_SECRET=your-32-char-jwt-secret
```

### 3. Set up the database

**Supabase:** Paste `schema.supabase.sql` into the Supabase SQL editor.

**MySQL:**
```bash
mysql -u root -p < schema.sql
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Authentication

### NextAuth.js (recommended for web)

Handles sessions automatically via HTTP-only cookie. Use in Server Components:

```ts
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/nextauth'

const session = await getServerSession(authOptions)
// session.user.id, session.user.role
```

Use in Client Components:

```ts
'use client'
import { useSession, signIn, signOut } from 'next-auth/react'

const { data: session } = useSession()
```

### Custom JWT (for API/mobile clients)

```ts
// Login
POST /api/auth/login
{ email, password } → { user, tokens: { accessToken, refreshToken } }

// Register
POST /api/auth/register
{ name, email, password } → { user, tokens }

// Refresh
POST /api/auth/refresh
{ refreshToken } → { accessToken }

// Get current user (Bearer token required)
GET /api/auth/me
Authorization: Bearer <accessToken>
```

---

## 🗄️ Database Toggle

Switch between Supabase and MySQL with one env change — no code changes needed:

```env
DB_PROVIDER=supabase   # Use Supabase
DB_PROVIDER=mysql      # Use MySQL
```

All operations go through `src/lib/db/index.ts`:

```ts
import { findUserByEmail, findUserById, createUser } from '@/lib/db'

const user = await findUserByEmail('user@example.com')
const newUser = await createUser({ name, email, passwordHash })
```

---

## 🔒 Middleware & Route Protection

`src/middleware.ts` runs on the Edge and handles:

- Redirects `/` → `/dashboard` for authenticated users
- Redirects `/dashboard/*` → `/login` for guests
- Redirects `/login`, `/register` → `/dashboard` for authenticated users
- Role-based access: `/dashboard/admin/*` requires `role === 'admin'`

---

## 🛠️ Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Type-check + production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript check without emitting |

---

## 📄 License

MIT
