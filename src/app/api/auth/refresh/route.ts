import { NextRequest } from 'next/server'
import { verifyToken, signAccessToken } from '@/lib/auth/jwt'
import { successResponse, errorResponse } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const { refreshToken } = await request.json()
    if (!refreshToken) return errorResponse('Refresh token required', 400)

    const payload = verifyToken(refreshToken)
    if (payload.type !== 'refresh') return errorResponse('Invalid token type', 401)

    const accessToken = signAccessToken({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    })

    return successResponse({ accessToken }, 'Token refreshed')
  } catch {
    return errorResponse('Invalid or expired refresh token', 401)
  }
}
