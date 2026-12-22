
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
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }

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
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex md:w-64 md:flex-col md:shrink-0 md:min-h-screen md:sticky md:top-0 md:h-screen p-6"
        style={{
          backgroundColor: 'var(--slate-navy)',
          color: '#FFFFFF',
        }}
      >
        <Link href="/dashboard" className="block mb-10">
          <h2 className="text-xl font-extrabold tracking-tight text-white">
            STUDY FORGE <span className="text-blue-400">AI</span>
          </h2>

          <p className="text-xs mt-2" style={{ color: '#A0AEC0' }}>
            Your potential, forged through learning.
          </p>
        </Link>

        <p
          className="text-xs font-semibold uppercase tracking-widest mb-4 px-3"
          style={{ color: '#94A3B8' }}
        >
          Learning Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div
          className="mt-auto border-t pt-6"
          style={{ borderColor: '#334155' }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 text-sm transition"
            style={{ color: '#A0AEC0' }}
          >
            <span>←</span>
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div
        className="md:hidden text-white"
        style={{ backgroundColor: 'var(--slate-navy)' }}
      >
        <div className="px-5 pt-5 pb-4">
          <Link href="/dashboard" className="block">
            <h2 className="text-lg font-extrabold tracking-tight text-white">
              STUDY FORGE <span className="text-blue-400">AI</span>
            </h2>

            <p className="text-xs mt-1" style={{ color: '#A0AEC0' }}>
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
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div
          className="border-t px-5 py-3"
          style={{ borderColor: '#334155' }}
        >
          <Link
            href="/"
            className="text-xs transition"
            style={{ color: '#A0AEC0' }}
          >
            ← Back to Website
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
}
