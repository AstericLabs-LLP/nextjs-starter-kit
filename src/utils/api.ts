import { NextResponse } from 'next/server'
import type { ApiResponse, ApiError } from '@/types'

export function successResponse<T>(
  data: T,
  message = 'Success',
  status = 200,
): NextResponse<ApiResponse<T>> {
  return NextResponse.json({ success: true, data, message }, { status })
}

export function errorResponse(
  message: string,
  statusCode = 500,
  errors?: Record<string, string[]>,
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, message, statusCode, errors },
    { status: statusCode },
  )
}

export function unauthorizedResponse(message = 'Unauthorized') {
  return errorResponse(message, 401)
}

export function notFoundResponse(message = 'Not found') {
  return errorResponse(message, 404)
}

export function validationErrorResponse(errors: Record<string, string[]>) {
  return errorResponse('Validation failed', 422, errors)
}
