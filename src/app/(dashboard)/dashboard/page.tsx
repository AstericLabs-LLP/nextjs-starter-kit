import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/nextauth'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard' }

const stats = [
  { label: 'Total Users', value: '2,450', change: '+12%', up: true },
  { label: 'Revenue', value: '$48,200', change: '+8.2%', up: true },
  { label: 'Active Sessions', value: '139', change: '+3.1%', up: true },
  { label: 'Uptime', value: '99.9%', change: '—', up: null },
]

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Good morning, {session?.user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here&apos;s what&apos;s happening with your project today.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, change, up }) => (
          <div key={label} className="card p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
            <p className="text-2xl font-semibold text-gray-900 mt-1">{value}</p>
            <p className={`text-xs mt-1 ${up === true ? 'text-green-600' : 'text-gray-400'}`}>
              {change} from last month
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-3">Tech Stack</h2>
          <ul className="space-y-2">
            {[
              ['⚡', 'Next.js 14', 'App Router + Server Components'],
              ['🔷', 'TypeScript 5', 'Strict mode throughout'],
              ['🎨', 'Tailwind CSS 3', 'Utility-first styling'],
              ['🛡️', 'NextAuth.js 4', 'OAuth + Credentials'],
              ['🔐', 'Custom JWT', 'Manual token management'],
              ['🐘', 'Supabase', 'Postgres + Realtime + RLS'],
              ['🐬', 'MySQL', 'mysql2 with connection pool'],
              ['🐻', 'Zustand', 'Client state management'],
              ['📡', 'Axios', 'HTTP client'],
            ].map(([icon, name, desc]) => (
              <li key={name} className="flex items-center gap-3 text-sm">
                <span>{icon}</span>
                <span className="font-medium text-gray-800 w-36 shrink-0">{name}</span>
                <span className="text-gray-500 text-xs">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-3">Auth Approaches</h2>
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-primary-50 border border-primary-100 p-4">
              <p className="font-semibold text-primary-800 mb-1">NextAuth.js (recommended)</p>
              <p className="text-primary-700 text-xs">Handles OAuth (Google, GitHub) + credentials. Session managed via JWT cookie. Use <code className="bg-primary-100 px-1 rounded">getServerSession()</code> in Server Components.</p>
            </div>
            <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
              <p className="font-semibold text-gray-800 mb-1">Custom JWT</p>
              <p className="text-gray-600 text-xs">Manual access + refresh token flow via <code className="bg-gray-100 px-1 rounded">/api/auth/login</code>, <code className="bg-gray-100 px-1 rounded">/api/auth/refresh</code>. Great for mobile API clients.</p>
            </div>
            <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
              <p className="font-semibold text-gray-800 mb-1">DB Toggle</p>
              <p className="text-gray-600 text-xs">Set <code className="bg-gray-100 px-1 rounded">DB_PROVIDER=supabase</code> or <code className="bg-gray-100 px-1 rounded">DB_PROVIDER=mysql</code> in <code className="bg-gray-100 px-1 rounded">.env</code> — no code changes needed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
