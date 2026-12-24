import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'How Study Forge AI Works | Student Learning Platform',
  description:
    'Learn how to use Study Forge AI. Create a free account, explore student study tools, organize schoolwork and build better learning habits.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/how-it-works',
  },

  openGraph: {
    title: 'How Study Forge AI Works',
    description:
      'Discover how Study Forge AI helps students organize schoolwork, access learning tools and build better study routines.',
    url: 'https://study-forge-ai-gamma.vercel.app/how-it-works',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const steps = [
  {
    number: '01',
    title: 'Create Your Free Account',
    description:
      'Sign up for Study Forge AI to access your personal learning workspace. Getting started is simple, and the core website is free to use.',
    icon: '👤',
  },
  {
    number: '02',
    title: 'Choose Your Study Tools',
    description:
      'Explore the tools available to you, including study guides, practice quizzes, AI tutoring, notes, presentation slides, and your study planner.',
    icon: '🧰',
  },
  {
    number: '03',
    title: 'Organize Your Learning',
    description:
      'Keep your notes, resources, assignments, and study plans organized in one convenient place.',
    icon: '📚',
  },
  {
    number: '04',
    title: 'Study Smarter',
    description:
      'Use your learning tools to review class material, practise what you have learned, and prepare for upcoming tests.',
    icon: '🚀',
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      <PublicNavbar />

      {/* Hero */}
      <section className="sf-container py-20 text-center sm:py-24">
        <span className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
          Simple. Organized. Student-Friendly.
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          How Study Forge AI Works
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          Everything you need to organize your schoolwork and improve your
          study routine, brought together in one place. Getting started takes
          just a few simple steps.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <GetStartedButton />
          <Link href="/features" className="btn-secondary">
            Explore Features
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="sf-container pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your Journey in 4 Steps
          </h2>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Start with an account and build a study routine that works for you.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              className="sf-card relative overflow-hidden p-7 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-hover)] text-3xl">
                  {step.icon}
                </div>

                <span className="text-3xl font-extrabold text-[var(--primary)] opacity-70">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

              <p className="mt-3 leading-7 text-[var(--muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools overview */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="sf-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything in One Study Space
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Study Forge AI brings together useful tools to help you stay
              organized throughout the school year.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['📖', 'Study Guides', 'Review lessons and prepare for tests.'],
              ['🧠', 'AI Tutor', 'Get help understanding school topics.'],
              ['📝', 'My Notes', 'Create and organize your study notes.'],
              ['📊', 'Slides', 'Prepare presentation materials.'],
              ['📅', 'Study Planner', 'Keep track of tasks and due dates.'],
              ['📁', 'My Resources', 'Keep your learning files organized.'],
            ].map(([icon, title, description]) => (
              <div key={title} className="sf-card p-6">
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-[var(--muted)]">
            Some AI-powered features are still being developed and will become
            available as they are completed.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sf-container py-20 text-center sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ready to Get Started?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
          Create your free account and bring your schoolwork together with
          Study Forge AI.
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