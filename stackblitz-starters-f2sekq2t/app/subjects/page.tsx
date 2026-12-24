import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'School Subjects | Mathematics, Science, English & More',
  description:
    'Explore Mathematics, Science, English, Social Studies, History, Geography, Languages, Computer Science and Arts with Study Forge AI.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/subjects',
  },

  openGraph: {
    title: 'Explore School Subjects | Study Forge AI',
    description:
      'Organize your learning across Mathematics, Science, English, History and more with Study Forge AI.',
    url: 'https://study-forge-ai-gamma.vercel.app/subjects',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const subjects = [
  {
    icon: '➗',
    name: 'Mathematics',
    description:
      'Review mathematical concepts, organize notes, and practise solving problems.',
    category: 'Core Subject',
  },
  {
    icon: '🔬',
    name: 'Science',
    description:
      'Explore scientific concepts, understand lessons, and prepare for science tests.',
    category: 'Core Subject',
  },
  {
    icon: '📖',
    name: 'English',
    description:
      'Improve reading comprehension, writing, vocabulary, and literary analysis.',
    category: 'Core Subject',
  },
  {
    icon: '🌎',
    name: 'Social Studies',
    description:
      'Study geography, history, cultures, government, and important world events.',
    category: 'Core Subject',
  },
  {
    icon: '🏛️',
    name: 'History',
    description:
      'Review historical events, important people, timelines, and their significance.',
    category: 'Additional Subject',
  },
  {
    icon: '🗺️',
    name: 'Geography',
    description:
      'Learn about countries, landscapes, environments, maps, and populations.',
    category: 'Additional Subject',
  },
  {
    icon: '🗣️',
    name: 'Languages',
    description:
      'Organize vocabulary, grammar notes, and language-learning material.',
    category: 'Additional Subject',
  },
  {
    icon: '💻',
    name: 'Computer Science',
    description:
      'Review computing concepts, programming fundamentals, and technology topics.',
    category: 'Additional Subject',
  },
  {
    icon: '🎨',
    name: 'Arts',
    description:
      'Keep track of creative projects, artistic concepts, and class materials.',
    category: 'Additional Subject',
  },
];

export default function SubjectsPage() {
  return (
    <main className="min-h-screen">
      <PublicNavbar />

      {/* Hero */}
      <section className="sf-container py-20 text-center sm:py-24">
        <span className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
          One Learning Space. Many Subjects.
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Explore Your Subjects
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          From mathematics and science to English and history, Study Forge AI
          helps you keep your schoolwork organized and make studying easier.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <GetStartedButton />
          <Link href="/features" className="btn-secondary">
            Explore Features
          </Link>
        </div>
      </section>

      {/* Subject Grid */}
      <section className="sf-container pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Find Your Subject
          </h2>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Explore different areas of learning and keep your study materials
            organized in one convenient place.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="sf-card flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-hover)] text-3xl">
                  {subject.icon}
                </div>

                <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                  {subject.category}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {subject.name}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                {subject.description}
              </p>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <span className="text-sm font-semibold text-[var(--primary)]">
                  Study with Study Forge AI
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How Subjects Work */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="sf-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              One Platform for All Your Learning
            </h2>

            <p className="mt-4 leading-7 text-[var(--muted)]">
              Whatever subject you're studying, use your Study Forge AI tools
              to build a more organized learning routine.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="sf-card p-7 text-center">
              <div className="text-4xl">📚</div>
              <h3 className="mt-4 text-lg font-bold">
                Organize Materials
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Keep your notes and learning resources organized by subject.
              </p>
            </div>

            <div className="sf-card p-7 text-center">
              <div className="text-4xl">🧠</div>
              <h3 className="mt-4 text-lg font-bold">
                Understand Lessons
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Use your study tools to review concepts and understand class
                material.
              </p>
            </div>

            <div className="sf-card p-7 text-center">
              <div className="text-4xl">🎯</div>
              <h3 className="mt-4 text-lg font-bold">
                Prepare for Tests
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Plan your study sessions and prepare for upcoming assessments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sf-container py-20 text-center sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Make Every Subject Count
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
          Bring your schoolwork together and build better study habits with
          Study Forge AI. It's free for everyone.
        </p>

        <div className="mt-8 flex justify-center">
          <GetStartedButton />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="sf-container flex flex-col items-center justify-between gap-4 py-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} Study Forge AI. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-[var(--muted)]">
            <Link href="/features" className="hover:text-[var(--primary)]">
              Features
            </Link>
            <Link href="/how-it-works" className="hover:text-[var(--primary)]">
              How It Works
            </Link>
            <Link href="/faq" className="hover:text-[var(--primary)]">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-[var(--primary)]">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}