import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { findUserByEmail, createUser } from '@/lib/db'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import { successResponse, errorResponse, validationErrorResponse } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    // Validation
    const errors: Record<string, string[]> = {}
    if (!name || name.trim().length < 2) errors.name = ['Name must be at least 2 characters']
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = ['Valid email is required']
    if (!password || password.length < 8) errors.password = ['Password must be at least 8 characters']
    if (Object.keys(errors).length > 0) return validationErrorResponse(errors)

    // Check existing user
    const existing = await findUserByEmail(email)
    if (existing) return errorResponse('Email already in use', 409)

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Create user
    const user = await createUser({ name: name.trim(), email: email.toLowerCase(), passwordHash })

    // Sign tokens
    const tokenPayload = { sub: user.id, email: user.email, role: user.role }
    const accessToken = signAccessToken(tokenPayload)
    const refreshToken = signRefreshToken(tokenPayload)

    return successResponse(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
        tokens: { accessToken, refreshToken },
      },
      'Account created successfully',
      201,
    )
  } catch (error) {
    console.error('[POST /api/auth/register]', error)
    return errorResponse('Internal server error', 500)
  }
}
