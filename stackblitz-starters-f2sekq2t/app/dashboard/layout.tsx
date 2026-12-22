import Link from 'next/link';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: '🏠' },
  { name: 'AI Tutor', href: '/tutor', icon: '🧠' },
  { name: 'Study Guides', href: '/study-guides', icon: '📚' },
  { name: 'My Notes', href: '/notes', icon: '📝' },
  { name: 'Slides', href: '/slides', icon: '📊' },
  { name: 'Study Planner', href: '/dashboard/planner', icon: '📅' },
  { name: 'Progress', href: '/progress', icon: '🎯' },
  { name: 'Resources', href: '/resources', icon: '🌐' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="w-full md:w-64 bg-slate-950 text-white md:min-h-screen p-6">
        <Link href="/dashboard" className="block mb-10">
          <h2 className="text-xl font-bold">STUDY FORGE AI</h2>
          <p className="text-xs text-slate-400 mt-1">
            Your potential, forged through learning.
          </p>
        </Link>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-white"
          >
            ← Back to Website
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        {children}
      </div>
    </div>
  );
}
