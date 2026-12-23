'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
  { name: 'AI Tutor', href: '/tutor', icon: '🧠' },
  { name: 'Study Guides', href: '/study-guides', icon: '📚' },
  { name: 'My Notes', href: '/notes', icon: '📝' },
  { name: 'Slides', href: '/slides', icon: '📊' },
  { name: 'Study Planner', href: '/dashboard/planner', icon: '📅' },
  { name: 'Resources', href: '/resources', icon: '🌐' },
  { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div
      className="min-h-screen md:flex"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      <aside
        className="hidden md:flex md:w-64 md:flex-col md:shrink-0 md:min-h-screen md:sticky md:top-0 md:h-screen p-5"
        style={{
          backgroundColor: 'var(--slate-navy)',
          color: '#FFFFFF',
        }}
      >
        <Link
          href="/dashboard"
          className="block rounded-2xl p-3 mb-9 transition hover:bg-white/5"
        >
          <h2 className="text-xl font-extrabold tracking-tight">
            STUDY FORGE <span className="text-blue-400">AI</span>
          </h2>
          <p className="text-xs mt-2 text-slate-400">
            Your potential, forged through learning.
          </p>
        </Link>

        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-4 px-3">
          Learning Workspace
        </p>

        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="text-lg transition-transform duration-200 group-hover:scale-110">
                  {item.icon}
                </span>
                <span>{item.name}</span>
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <span>←</span>
            Back to Website
          </Link>
        </div>
      </aside>

      <div
        className="md:hidden text-white"
        style={{ backgroundColor: 'var(--slate-navy)' }}
      >
        <div className="px-5 pt-5 pb-4">
          <Link href="/dashboard" className="block">
            <h2 className="text-lg font-extrabold tracking-tight">
              STUDY FORGE <span className="text-blue-400">AI</span>
            </h2>
            <p className="text-xs mt-1 text-slate-400">
              Your potential, forged through learning.
            </p>
          </Link>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-4 pb-4">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-5 py-3">
          <Link
            href="/"
            className="text-xs font-medium text-slate-400 transition hover:text-white"
          >
            ← Back to Website
          </Link>
        </div>
      </div>

      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
}