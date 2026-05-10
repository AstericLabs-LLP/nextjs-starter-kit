import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/nextauth'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Profile' }

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  const user = session?.user

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account information.</p>
      </div>

      <div className="card p-6 mb-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-2xl font-semibold shrink-0">
          {user?.name?.slice(0, 2).toUpperCase() ?? 'U'}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{user?.name}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-primary-100 text-primary-700 font-medium capitalize">
            {(user as { role?: string })?.role ?? 'user'}
          </span>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-5">Session Info</h2>
        <div className="space-y-3 text-sm">
          {[
            ['User ID', user?.id ?? '—'],
            ['Name', user?.name ?? '—'],
            ['Email', user?.email ?? '—'],
            ['Role', (user as { role?: string })?.role ?? 'user'],
            ['Provider', 'NextAuth.js (JWT strategy)'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-gray-500">{label}</span>
              <span className="font-medium text-gray-800 font-mono text-xs">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
