/**
 * DB Provider abstraction
 *
 * Set DB_PROVIDER=supabase or DB_PROVIDER=mysql in your .env
 * All database operations should go through this layer.
 */

import type { AppUser } from '@/types'

export type DbProvider = 'supabase' | 'mysql'

export function getDbProvider(): DbProvider {
  const provider = process.env.DB_PROVIDER as DbProvider
  if (!provider || !['supabase', 'mysql'].includes(provider)) {
    console.warn('DB_PROVIDER not set or invalid. Defaulting to supabase.')
    return 'supabase'
  }
  return provider
}

// ─── User operations ──────────────────────────────────────────────────────────

export async function findUserByEmail(email: string): Promise<AppUser | null> {
  const provider = getDbProvider()

  if (provider === 'supabase') {
    const { supabaseAdmin } = await import('./supabase')
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('email', email)
      .single()
    if (error || !data) return null
    return data as AppUser
  }

  // MySQL
  const { query } = await import('./mysql')
  const rows = await query<AppUser>(
    'SELECT * FROM users WHERE email = ? LIMIT 1',
    [email],
  )
  return rows[0] ?? null
}

export async function findUserById(id: string): Promise<AppUser | null> {
  const provider = getDbProvider()

  if (provider === 'supabase') {
    const { supabaseAdmin } = await import('./supabase')
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
    if (error || !data) return null
    return data as AppUser
  }

  const { query } = await import('./mysql')
  const rows = await query<AppUser>(
    'SELECT * FROM users WHERE id = ? LIMIT 1',
    [id],
  )
  return rows[0] ?? null
}

export async function createUser(payload: {
  name: string
  email: string
  passwordHash: string
}): Promise<AppUser> {
  const provider = getDbProvider()

  if (provider === 'supabase') {
    const { supabaseAdmin } = await import('./supabase')
    const { data, error } = await supabaseAdmin
      .from('users')
      .insert({
        name: payload.name,
        email: payload.email,
        password_hash: payload.passwordHash,
        role: 'user',
      })
      .select()
      .single()
    if (error || !data) throw new Error(error?.message ?? 'Failed to create user')
    return data as AppUser
  }

  const { execute, query } = await import('./mysql')
  const result = await execute(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [payload.name, payload.email, payload.passwordHash, 'user'],
  )
  const rows = await query<AppUser>(
    'SELECT * FROM users WHERE id = ? LIMIT 1',
    [result.insertId],
  )
  if (!rows[0]) throw new Error('Failed to create user')
  return rows[0]
}
