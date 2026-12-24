import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'About Study Forge AI | Our Mission and Vision',
  description:
    'Learn about Study Forge AI, our mission to make studying more organized and accessible, and our vision to help students succeed with useful learning tools.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/about',
  },

  openGraph: {
    title: 'About Study Forge AI | Study Smarter. Achieve More.',
    description:
      'Discover the story, mission and vision behind Study Forge AI, a student learning platform designed to bring useful study tools together in one place.',
    url: 'https://study-forge-ai-gamma.vercel.app/about',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <PublicNavbar />

      {/* Hero */}
      <section className="sf-container py-20 text-center sm:py-24">
        <span className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
          More Than Just a Study Platform
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          About Study Forge AI
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          Helping students study smarter, stay organized, and reach their
          potential through one connected learning platform.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <GetStartedButton />
          <Link href="/features" className="btn-secondary">
            Explore Our Features
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="sf-container grid items-center gap-12 py-20 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
              Where It Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Our Story
            </h2>

            <p className="mt-6 leading-8 text-[var(--muted)]">
              Study Forge AI was created after noticing how many students
              struggle with keeping their schoolwork organized, building
              effective homework trackers, and improving their grades.
            </p>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              We wanted to create something that could make studying easier
              and give students the tools they need in one convenient place.
            </p>
          </div>

          <div className="sf-card p-8 sm:p-10">
            <div className="text-5xl">💡</div>

            <h3 className="mt-6 text-2xl font-bold">
              One Idea. One Platform.
            </h3>

            <p className="mt-4 leading-7 text-[var(--muted)]">
              Instead of making students search across different websites
              for their learning tools, we wanted to bring everything
              together in one organized space.
            </p>

            <div className="mt-7 border-t border-[var(--border)] pt-6">
              <p className="text-lg font-bold text-[var(--primary)]">
                Study smarter. Achieve more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="sf-container py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Our Mission & Vision
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            Everything we build is guided by what we want to achieve for
            students and their learning experience.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="sf-card p-8">
            <div className="text-4xl">🎯</div>

            <h3 className="mt-5 text-2xl font-bold">
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              Our mission is to make studying more effective and organized
              by bringing useful learning tools together on one platform.
              We want to give students a better way to manage schoolwork,
              understand lessons, and prepare for assessments.
            </p>
          </div>

          <div className="sf-card p-8">
            <div className="text-4xl">🚀</div>

            <h3 className="mt-5 text-2xl font-bold">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              We want Study Forge AI to grow into a platform used by
              50,000 students, helping learners everywhere organize their
              schoolwork and make the most of their education.
            </p>

            <div className="mt-6 rounded-xl bg-[var(--surface-hover)] p-5">
              <p className="text-3xl font-extrabold text-[var(--primary)]">
                50,000
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Our future user goal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="sf-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
              Why Study Forge AI?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Everything Students Need in One Place
            </h2>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              What makes Study Forge AI different is our goal of bringing
              multiple study and organization tools together instead of
              making students depend on several separate platforms.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: '📖',
                title: 'Study Guides',
                description: 'Organize learning and review important lessons.',
              },
              {
                icon: '🧠',
                title: 'AI Tutor',
                description: 'Get help understanding challenging topics.',
              },
              {
                icon: '📝',
                title: 'Notes',
                description: 'Keep your school notes together.',
              },
              {
                icon: '📊',
                title: 'Presentations',
                description: 'Prepare and organize presentation materials.',
              },
              {
                icon: '📅',
                title: 'Study Planner',
                description: 'Manage assignments, tasks, and due dates.',
              },
              {
                icon: '📁',
                title: 'Resources',
                description: 'Keep important learning files organized.',
              },
            ].map((feature) => (
              <div key={feature.title} className="sf-card p-6">
                <div className="text-3xl">{feature.icon}</div>
                <h3 className="mt-4 font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-[var(--muted)]">
            Some AI-powered tools are still being developed and will become
            available as they are completed.
          </p>
        </div>
      </section>

      {/* Free Access */}
      <section className="sf-container py-20">
        <div className="sf-card mx-auto max-w-4xl p-8 text-center sm:p-12">
          <div className="text-4xl">💙</div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Education Should Be Accessible
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--muted)]">
            Study Forge AI is designed to be free for everyone. Our goal is
            to make helpful study tools accessible without requiring students
            to pay for subscriptions or premium access.
          </p>

          <div className="mt-8 flex justify-center">
            <Link href="/pricing" className="btn-secondary">
              Learn About Our Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sf-container pb-20 text-center sm:pb-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Be Part of the Journey
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
          Join Study Forge AI and take a step toward a more organized and
          effective learning experience.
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
            <Link href="/pricing" className="hover:text-[var(--primary)]">
              Pricing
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