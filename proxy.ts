import { NextResponse, type NextRequest } from 'next/server';
import { brandById, brandForHost } from './lib/registry';

const DEV = process.env.NODE_ENV !== 'production';

/** Maps the request host to a brand and rewrites /path to /<brand-id>/path. */
export function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? request.nextUrl.host;
  const override = DEV ? request.nextUrl.searchParams.get('brand') : null;
  // In dev, ?brand=<id> also works on plain localhost and is remembered in a cookie for later links.
  const brand =
    brandById(override ?? undefined) ??
    brandForHost(host) ??
    (DEV ? brandById(request.cookies.get('brand')?.value) : undefined);

  if (!brand) {
    return new NextResponse(`No brand is configured for host "${host}".\n`, { status: 404 });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${brand.id}${url.pathname === '/' ? '' : url.pathname}`;
  const headers = new Headers(request.headers);
  headers.set('x-brand', brand.id); // read by app/global-not-found.tsx, which has no [brand] param
  const response = NextResponse.rewrite(url, { request: { headers } });
  if (override === brand.id) response.cookies.set('brand', brand.id, { path: '/', sameSite: 'lax' });
  return response;
}

export const config = {
  matcher: ['/((?!_next/).*)'],
};
