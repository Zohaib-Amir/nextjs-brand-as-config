'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** A nav link that marks the current page. The pathname may still carry the proxy's /<brand-id> prefix. */
export function NavLink({ href, prefix, children }: { href: string; prefix: string; children: ReactNode }) {
  const pathname = usePathname();
  const inBrand = pathname === prefix || pathname.startsWith(`${prefix}/`);
  const current = (inBrand ? pathname.slice(prefix.length) : pathname) || '/';
  return (
    <Link href={href} aria-current={current === href ? 'page' : undefined}>
      {children}
    </Link>
  );
}
