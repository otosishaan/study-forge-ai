import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'Free Student Study Tools | Study Forge AI Pricing',
  description:
    'Study Forge AI is free for everyone. Explore student study tools with no subscriptions, paid plans, hidden fees or required payments. Optional donations help support development.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/pricing',
  },

  openGraph: {
    title: 'Study Forge AI Pricing | Free for Everyone',
    description:
      'Access Study Forge AI student learning tools without subscriptions or paid plans. Optional donations support future development.',
    url: 'https://study-forge-ai-gamma.vercel.app/pricing',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const includedFeatures = [
  'Access to the Study Forge AI platform',
  'Study guides and practice tools',
  'AI Tutor when available',
  'Personal notes and organization',
  'Presentation slides when available',
  'Study planner and task management',
  'Personal resource library',
  'Future core features',
];

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <PublicNavbar />

      {/* Hero */}
      <section className="sf-container py-20 text-center sm:py-24">
        <span className="inline-flex rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
          Learning Should Be Accessible
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Powerful Study Tools.
          <span className="block text-[var(--primary)]">
            Completely Free.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          Study Forge AI is built around one simple belief: every student
          deserves access to helpful learning tools, regardless of their
          financial situation.
        </p>

        <div className="mt-9 flex justify-center">
          <GetStartedButton />
        </div>
      </section>

      {/* Free Plan */}
      <section className="sf-container pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="sf-card overflow-hidden">
            <div className="border-b border-[var(--border)] p-8 text-center sm:p-10">
              <span className="inline-flex rounded-full bg-[var(--surface-hover)] px-4 py-2 text-sm font-bold text-[var(--primary)]">
                Available to Everyone
              </span>

              <h2 className="mt-5 text-3xl font-extrabold">
                The Study Forge AI Plan
              </h2>

              <div className="mt-5 flex items-baseline justify-center gap-2">
                <span className="text-6xl font-extrabold tracking-tight">
                  $0
                </span>
                <span className="text-lg text-[var(--muted)]">
                  / forever
                </span>
              </div>

              <p className="mt-4 text-[var(--muted)]">
                No subscriptions. No hidden fees. No payment required.
              </p>
            </div>

            <div className="p-8 sm:p-10">
              <h3 className="text-lg font-bold">
                What's included?
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {includedFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-[var(--primary)]">
                      ✓
                    </span>
                    <span className="text-sm leading-6">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex justify-center">
                <GetStartedButton />
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-[var(--muted)]">
                Some AI-powered tools are still being developed. Features will
                become available as they are completed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donations */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="sf-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-5xl">💙</div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Support the Future of Study Forge AI
            </h2>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              Study Forge AI is intended to remain free for everyone. If you
              believe in our mission, you may choose to support the project
              through an optional donation.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
            <div className="sf-card p-6 text-center">
              <div className="text-3xl">🛠️</div>
              <h3 className="mt-4 font-bold">
                Improve the Website
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Help us improve the platform and make it more useful for
                students.
              </p>
            </div>

            <div className="sf-card p-6 text-center">
              <div className="text-3xl">💡</div>
              <h3 className="mt-4 font-bold">
                Develop New Features
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Support the development of new study tools and improvements.
              </p>
            </div>

            <div className="sf-card p-6 text-center">
              <div className="text-3xl">🚀</div>
              <h3 className="mt-4 font-bold">
                Support the Team
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Help support the ongoing work behind Study Forge AI.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[var(--border)] p-6 text-center">
            <h3 className="text-xl font-bold">
              Every Contribution Is Optional
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Donations will never unlock features, improve account privileges,
              or give anyone special advantages. Everyone gets access to the
              same core platform.
            </p>

            <p className="mt-4 text-sm font-semibold text-[var(--primary)]">
              Donation payments will be introduced after a secure payment
              provider is selected and connected.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="sf-container py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 space-y-4 text-left">
            <div className="sf-card p-6">
              <h3 className="font-bold">
                Is Study Forge AI really free?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Yes! The goal is to keep the core platform free for everyone,
                without paid plans or subscriptions.
              </p>
            </div>

            <div className="sf-card p-6">
              <h3 className="font-bold">
                Do I have to donate?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                No. Donations are completely optional. You can use the
                platform without contributing anything.
              </p>
            </div>

            <div className="sf-card p-6">
              <h3 className="font-bold">
                Do donations unlock extra features?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                No. Every student receives the same access, whether they
                donate or not.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/faq"
              className="font-semibold text-[var(--primary)] hover:underline"
            >
              Visit our FAQ page →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sf-container pb-20 text-center sm:pb-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Your Education. Your Tools. Your Future.
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
          Start organizing your learning with Study Forge AI today. No payment
          required.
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
            <Link href="/about" className="hover:text-[var(--primary)]">
              About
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