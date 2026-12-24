
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import GetStartedButton from './GetStartedButton';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/features' },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Subjects', href: '/subjects' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About', href: '/about' },
];

export default function PublicNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
      }}
    >
      <nav className="sf-container flex items-center justify-between py-4">

        {/* Branding */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-lg md:text-xl font-extrabold tracking-tight">
            STUDY FORGE{' '}
            <span style={{ color: 'var(--primary)' }}>AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="text-sm font-semibold transition-colors hover:opacity-70"
                style={{
                  color: active ? 'var(--primary)' : 'var(--muted)',
                }}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Account Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-semibold px-3 py-2"
            style={{ color: 'var(--muted)' }}
          >
            Log In
          </Link>

          <GetStartedButton />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="lg:hidden rounded-xl border p-2 text-xl"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--foreground)',
          }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t"
          style={{
            backgroundColor: 'var(--card)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="sf-container py-5 flex flex-col gap-2">

            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className="rounded-xl px-4 py-3 text-sm font-semibold transition"
                  style={{
                    backgroundColor: active
                      ? 'var(--muted-background)'
                      : 'transparent',
                    color: active
                      ? 'var(--primary)'
                      : 'var(--foreground)',
                  }}
                >
                  {item.name}
                </Link>
              );
            })}

            <div
              className="border-t pt-4 mt-2 flex flex-col gap-3"
              style={{ borderColor: 'var(--border)' }}
            >
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold px-4 py-2"
                style={{ color: 'var(--foreground)' }}
              >
                Log In
              </Link>

              <GetStartedButton />
            </div>

            <div className="flex gap-5 px-4 pt-2 text-sm">
              <Link
                href="/faq"
                onClick={() => setMenuOpen(false)}
                style={{ color: 'var(--muted)' }}
              >
                FAQ
              </Link>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                style={{ color: 'var(--muted)' }}
              >
                Contact
              </Link>

              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                style={{ color: 'var(--muted)' }}
              >
                Blog
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
