import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import authMiddleware from './middlewears/authMiddleware'

export async function proxy(request: NextRequest) {
  // Use the return value from authMiddleware
  const response = authMiddleware(request)
  // If authMiddleware returns a response (for redirects), return it
  if (response) return response
  // Otherwise continue with the normal flow
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
}