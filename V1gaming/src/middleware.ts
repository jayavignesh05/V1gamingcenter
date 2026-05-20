import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Browser-la namma set panna secret cookie irukka nu paakurom
  const adminToken = request.cookies.get('admin_session');

  // User /admin/user-detail path-ku poga try panna:
  if (request.nextUrl.pathname.startsWith('/admin/user-detail')) {
    
    // Cookie illana (login pannalana) illa thappana value irundha:
    if (!adminToken || adminToken.value !== 'super_secret_v1_token_2026') {
      // Direct-a login page-ku thirumba thalli vidu!
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  // Cookie correct-a irundha ulla vidu
  return NextResponse.next();
}

// Indha security guard entha URL-ku ellam work aaganum:
export const config = {
  matcher: ['/admin/user-detail/:path*'],
};
