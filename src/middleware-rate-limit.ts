import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple rate limiting usando headers
const RATE_LIMIT = 100 // requests per minute
const WINDOW_SIZE = 60 * 1000 // 1 minute in milliseconds

export function middleware(request: NextRequest) {
  // Get client IP
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
  
  // Simple rate limiting logic (esto se resetea en cada deploy)
  const now = Date.now()
  const rateLimitKey = `rate_limit_${ip}`
  
  // En producción, usarías una base de datos como Redis
  // Por ahora, solo loggeamos requests sospechosos
  const userAgent = request.headers.get('user-agent') || ''
  const isBot = /bot|crawler|spider|scraper/i.test(userAgent)
  
  if (isBot) {
    console.log(`Bot detected from ${ip}: ${userAgent}`)
    // Opcional: bloquear bots maliciosos
    // return new Response('Too Many Requests', { status: 429 })
  }
  
  // Continue with normal flow
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}