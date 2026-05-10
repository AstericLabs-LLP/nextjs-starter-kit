import { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth/jwt'
import { findUserById } from '@/lib/db'
import { successResponse, errorResponse, unauthorizedResponse } from '@/utils/api'

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader?.startsWith('Bearer ')) return unauthorizedResponse()

    const token = authHeader.slice(7)
    const payload = verifyToken(token)
    if (payload.type !== 'access') return unauthorizedResponse()

    const user = await findUserById(payload.sub)
    if (!user) return errorResponse('User not found', 404)

    return successResponse({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      createdAt: user.createdAt,
    })
  } catch {
    return unauthorizedResponse('Invalid or expired token')
  }
}
