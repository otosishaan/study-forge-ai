import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'Free Student Learning Tools & Features',
  description:
    'Explore Study Forge AI features, including a study planner, personal notes, learning resources, AI tutoring, study guides and presentation tools for students.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/features',
  },

  openGraph: {
    title: 'Study Forge AI Features | Student Learning Tools',
    description:
      'Discover tools designed to help students organize schoolwork, manage notes, prepare for tests and improve their learning.',
    url: 'https://study-forge-ai-gamma.vercel.app/features',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const features = [
  {
    icon: '📖',
    title: 'Study Guides & Practice Quizzes',
    description:
      'Prepare for tests with organized study materials, revision notes, cheat sheets, and practice quiz options.',
    details: [
      'Complete study guides',
      'Chapter-by-chapter and lesson-by-lesson formats',
      'One-page cheat sheets',
      'Practice quiz difficulty and question settings',
    ],
    href: '/study-guides',
    status: 'AI integration in progress',
    available: false,
  },
  {
    icon: '🧠',
    title: 'AI Tutor',
    description:
      'Get ready to explore difficult school subjects, ask questions, and work through challenging concepts.',
    details: [
      'Choose your school subject',
      'Enter questions about difficult topics',
      'Designed for learning support',
      'Personalized AI assistance planned',
    ],
    href: '/tutor',
    status: 'AI integration in progress',
    available: false,
  },
  {
    icon: '📝',
    title: 'My Notes',
    description:
      'Create and organize your own school notes in a personal workspace connected to your account.',
    details: [
      'Create and edit notes',
      'Organize notes by subject',
      'Search note titles and content',
      'Save and delete notes',
    ],
    href: '/notes',
    status: 'Available now',
    available: true,
  },
  {
    icon: '📊',
    title: 'Presentation Slides',
    description:
      'Set up presentations for school assignments, projects, and classroom presentations.',
    details: [
      'Choose a presentation title and topic',
      'Select your subject and grade',
      'Choose the number of slides',
      'Select a presentation style',
    ],
    href: '/slides',
    status: 'AI generation in progress',
    available: false,
  },
  {
    icon: '📅',
    title: 'Study Planner',
    description:
      'Stay organized by keeping track of assignments, tests, projects, deadlines, and study sessions.',
    details: [
      'Create and manage tasks',
      'Set due dates and priorities',
      'Track completed tasks',
      'Save your tasks to your account',
    ],
    href: '/dashboard/planner',
    status: 'Available now',
    available: true,
  },
  {
    icon: '📂',
    title: 'My Resources',
    description:
      'Keep your school documents and learning materials organized in your own resource library.',
    details: [
      'Upload multiple school documents',
      'Organize files by subject and category',
      'Search and filter saved materials',
      'Download or remove files',
    ],
    href: '/resources',
    status: 'Available now',
    available: true,
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <PublicNavbar />

      {/* Hero */}
      <section className="px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-24">
        <div className="sf-container mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted-bg)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            Everything you need to study smarter
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Powerful tools for your
            <span className="block text-[var(--primary)]">
              learning journey.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            From organizing your schoolwork to preparing for exams,
            Study Forge AI brings your learning tools together in
            one convenient place.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <GetStartedButton />

            <Link
              href="/how-it-works"
              className="btn-secondary rounded-xl px-7 py-3.5 text-center font-semibold"
            >
              See How It Works
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ['6', 'Learning tools'],
              ['3', 'Core tools available'],
              ['1', 'Learning workspace'],
            ].map(([number, label]) => (
              <div
                key={label}
                className="sf-card rounded-2xl p-5"
              >
                <p className="text-3xl font-extrabold text-[var(--primary)]">
                  {number}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--muted)] sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 sm:px-6 md:py-20">
        <div className="sf-container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
              Explore Study Forge AI
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Your learning toolkit
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--muted)]">
              Explore the tools designed to help you organize,
              prepare, and make progress with your schoolwork.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="sf-card flex h-full flex-col rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-3xl">
                    {feature.icon}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-center text-xs font-bold ${
                      feature.available
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {feature.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {feature.description}
                </p>

                <div className="my-6 h-px bg-[var(--border)]" />

                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Feature highlights
                </p>

                <ul className="mb-7 flex-1 space-y-3">
                  {feature.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm leading-6"
                    >
                      <span className="mt-0.5 font-bold text-[var(--primary)]">
                        ✓
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={feature.href}
                  className="btn-secondary flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-80"
                >
                  Explore Feature →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI Development Notice */}
      <section className="px-4 py-12 sm:px-6 md:py-16">
        <div className="sf-container mx-auto max-w-5xl">
          <div className="sf-card rounded-3xl p-7 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-3xl">
                ✨
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  What's coming next
                </p>

                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  More intelligent learning tools.
                </h2>

                <p className="mt-4 leading-7 text-[var(--muted)]">
                  We're developing AI-powered learning capabilities
                  to connect your study materials with personalized
                  explanations, practice questions, study guides,
                  and presentation creation.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'AI-generated study guides',
                    'Interactive practice quizzes',
                    'AI-powered tutoring',
                    'Presentation generation',
                    'Learning material integration',
                    'More personalized study support',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <span className="text-[var(--primary)]">✦</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 pt-10 sm:px-6">
        <div className="sf-container mx-auto max-w-5xl">
          <div className="rounded-3xl bg-[var(--primary)] px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to take control of your learning?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base font-semibold leading-7 text-white sm:text-lg">
              Get organized, manage your schoolwork, and make
              every study session count with Study Forge AI.
            </p>

            <div className="mt-8 flex justify-center">
              <GetStartedButton />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-4 py-8 sm:px-6">
        <div className="sf-container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold">
              Study Forge AI
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Learn smarter. Achieve more.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
            <Link href="/" className="hover:text-[var(--primary)]">
              Home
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

          <p className="text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} Study Forge AI
          </p>
        </div>
      </footer>
    </main>
  );
}