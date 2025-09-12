import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Get client IP correctly for Next.js
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'
  
  // Detect and log bot traffic
  const userAgent = request.headers.get('user-agent') || ''
  const isBot = /bot|crawler|spider|scraper/i.test(userAgent)
  
  if (isBot) {
    console.log(`Bot detected from ${ip}: ${userAgent.substring(0, 100)}`)
    // En producción podrías bloquear ciertos bots:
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