import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const cookies = request.cookies.get('isLogin')
  if (
    request.nextUrl.pathname.startsWith('/login') &&
    cookies?.value === 'true'
  ) {
    const url = request.nextUrl.clone()
    url.pathname = '/home'
    // return NextResponse.rewrite(new URL('home', request.url))
  }

  if (
    request.nextUrl.pathname.startsWith('/register') &&
    cookies?.value === 'true'
  ) {
    const url = request.nextUrl.clone()
    url.pathname = '/home'
    // return NextResponse.rewrite(new URL('home', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
