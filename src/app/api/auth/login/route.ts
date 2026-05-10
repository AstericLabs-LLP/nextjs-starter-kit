import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { findUserByEmail } from '@/lib/db'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import { successResponse, errorResponse, validationErrorResponse } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Basic validation
    const errors: Record<string, string[]> = {}
    if (!email) errors.email = ['Email is required']
    if (!password) errors.password = ['Password is required']
    if (Object.keys(errors).length > 0) return validationErrorResponse(errors)

    // Find user
    const user = await findUserByEmail(email)
    if (!user) return errorResponse('Invalid email or password', 401)

    // Verify password
    const passwordHash = (user as unknown as { password_hash: string }).password_hash
    const isValid = await bcrypt.compare(password, passwordHash)
    if (!isValid) return errorResponse('Invalid email or password', 401)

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
      'Login successful',
    )
  } catch (error) {
    console.error('[POST /api/auth/login]', error)
    return errorResponse('Internal server error', 500)
  }
}
