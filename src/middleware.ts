import { NextResponse } from 'next/server'
export function middleware(request: Request) {
  // Contoh: redirect root ke dashboard
  if (new URL(request.url).pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  return NextResponse.next()
}
export const config = { matcher: ['/'] }