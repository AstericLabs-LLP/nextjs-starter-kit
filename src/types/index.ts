import type { DefaultSession } from 'next-auth'

// ─── Extend NextAuth session types ───────────────────────────────────────────

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: 'admin' | 'user'
    } & DefaultSession['user']
    accessToken?: string
  }

  interface User {
    id: string
    role: 'admin' | 'user'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: 'admin' | 'user'
    accessToken?: string
  }
}

// ─── App User ────────────────────────────────────────────────────────────────

export interface AppUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  avatar?: string | null
  createdAt: string
  updatedAt: string
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface JwtPayload {
  sub: string
  email: string
  role: 'admin' | 'user'
  type: 'access' | 'refresh'
  iat: number
  exp: number
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean
  data: T
  message: string
}

export interface ApiError {
  success: false
  message: string
  errors?: Record<string, string[]>
  statusCode: number
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ─── DB ──────────────────────────────────────────────────────────────────────

export type DbProvider = 'supabase' | 'mysql'
