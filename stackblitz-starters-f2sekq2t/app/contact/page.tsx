import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';

export const metadata: Metadata = {
  title: 'Contact Study Forge AI | Help and Support',
  description:
    'Contact the Study Forge AI team with questions, feedback, suggestions, or reports about problems with the student learning platform.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/contact',
  },

  openGraph: {
    title: 'Contact Study Forge AI | Help and Support',
    description:
      'Have a question, found a problem, or have an idea? Find help and learn how to contact the Study Forge AI team.',
    url: 'https://study-forge-ai-gamma.vercel.app/contact',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

export default function ContactPage() {
  return (
    <>
      <PublicNavbar />

      <main className="sf-container py-12 sm:py-16">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <span className="sf-label">GET IN TOUCH</span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-5 text-base leading-8 text-[var(--muted)] sm:text-lg">
            Have a question, found a problem, or have an idea for Study Forge AI?
            We would love to hear from you.
          </p>
        </section>

        {/* Contact options */}
        <section className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="sf-card p-7">
            <div className="text-3xl">✉️</div>

            <h2 className="mt-4 text-xl font-bold">
              General Questions
            </h2>

            <p className="mt-3 leading-7 text-[var(--muted)]">
              Have questions about the platform, its features, or how to
              get started? Check our FAQ page or contact our team.
            </p>

            <Link
              href="/faq"
              className="mt-5 inline-block font-semibold text-[var(--primary)] hover:underline"
            >
              Visit FAQs →
            </Link>
          </div>

          <div className="sf-card p-7">
            <div className="text-3xl">🛠️</div>

            <h2 className="mt-4 text-xl font-bold">
              Report a Problem
            </h2>

            <p className="mt-3 leading-7 text-[var(--muted)]">
              Found a bug or something that is not working correctly?
              Let us know what happened so we can investigate and improve
              Study Forge AI.
            </p>

            <Link
              href="/faq"
              className="mt-5 inline-block font-semibold text-[var(--primary)] hover:underline"
            >
              Read FAQs →
            </Link>
          </div>
        </section>

        {/* Contact form placeholder */}
        <section className="sf-card mx-auto mt-8 max-w-5xl p-7 sm:p-10">
          <h2 className="text-2xl font-bold">
            Send Us a Message
          </h2>

          <p className="mt-3 leading-7 text-[var(--muted)]">
            Our contact form is being prepared. In the meantime, you can
            explore the website and visit our FAQ page for answers to
            common questions.
          </p>

          <div className="mt-7 rounded-xl border border-[var(--border)] p-5">
            <p className="font-semibold">
              Contact form coming soon
            </p>

            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              We are working on a reliable way for visitors to send
              messages directly to the Study Forge AI team.
            </p>
          </div>

          <Link
            href="/faq"
            className="btn-secondary mt-6 inline-block"
          >
            Visit Help Centre
          </Link>
        </section>

        {/* Suggestions */}
        <section className="mx-auto mt-14 max-w-3xl text-center">
          <h2 className="text-2xl font-bold">
            Help Us Improve
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            Study Forge AI is constantly growing. Your suggestions and
            feedback can help us make studying easier and more effective
            for students.
          </p>

          <Link
            href="/features"
            className="mt-5 inline-block font-semibold text-[var(--primary)] hover:underline"
          >
            Explore our features →
          </Link>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-[var(--border)] pt-8 text-center">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/features" className="hover:underline">Features</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/faq" className="hover:underline">FAQ</Link>
            <Link href="/pricing" className="hover:underline">Pricing</Link>
          </div>

          <p className="mt-6 text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} Study Forge AI. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}