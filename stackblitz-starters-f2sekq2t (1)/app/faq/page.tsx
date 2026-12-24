import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';
import GetStartedButton from '@/components/GetStartedButton';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Study Forge AI Help Centre',
  description:
    'Find answers to common questions about Study Forge AI, including free accounts, study tools, AI features, homework organization, and customer support.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/faq',
  },

  openGraph: {
    title: 'Study Forge AI FAQ | Help Centre',
    description:
      'Get answers about Study Forge AI features, accounts, pricing, study tools, and support.',
    url: 'https://study-forge-ai-gamma.vercel.app/faq',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const faqSections = [
  {
    title: 'About Study Forge AI',
    questions: [
      {
        question: 'What is Study Forge AI?',
        answer:
          'Study Forge AI is a student-focused learning platform designed to help students organize their schoolwork, study more effectively, and manage their learning in one place.',
      },
      {
        question: 'Who can use Study Forge AI?',
        answer:
          'Study Forge AI is designed for students of different grade levels and subjects who want to improve their study habits and stay organized.',
      },
      {
        question: 'What makes Study Forge AI different?',
        answer:
          'Study Forge AI brings multiple study and organization tools together in one platform, so students do not need to rely on several separate websites.',
      },
    ],
  },
  {
    title: 'Accounts and Pricing',
    questions: [
      {
        question: 'Is Study Forge AI free?',
        answer:
          'Yes! Study Forge AI is designed to be completely free. There are no paid plans, subscriptions, or required payments.',
      },
      {
        question: 'Are there hidden fees or premium features?',
        answer:
          'No. Study Forge AI does not have paid feature tiers. The goal is to make its learning tools accessible to everyone.',
      },
      {
        question: 'Can I support Study Forge AI?',
        answer:
          'Yes! You may optionally donate to help improve the website, develop new features, and support the team. Donations are completely optional and never unlock extra features or special privileges.',
      },
    ],
  },
  {
    title: 'Study Tools and Features',
    questions: [
      {
        question: 'What tools are available?',
        answer:
          'Study Forge AI currently includes My Notes, Study Planner, and My Resources. Other tools include the AI Tutor, Study Guides, Practice Quizzes, and Presentation Slides, with some AI-powered functionality still being developed.',
      },
      {
        question: 'Can I organize my homework?',
        answer:
          'Yes! The Study Planner helps you create tasks, set due dates, choose priorities, and track completed work.',
      },
      {
        question: 'Can I save my notes?',
        answer:
          'Yes! My Notes allows you to create, edit, organize, search, and manage your study notes.',
      },
      {
        question: 'Can I upload school documents?',
        answer:
          'Yes! My Resources provides a place to upload and organize your school files, such as PDFs, documents, presentations, and supported images.',
      },
      {
        question: 'Is the AI Tutor fully working?',
        answer:
          'The AI Tutor interface is available, but its AI response functionality is still being developed. Some other AI-powered tools are also under development.',
      },
      {
        question: 'Can Study Forge AI create study guides and quizzes?',
        answer:
          'Study Guides and Practice Quizzes are part of the platform. Their AI generation, document processing, grading, and explanation features are still being developed.',
      },
      {
        question: 'Can I generate presentations?',
        answer:
          'The Presentation Slides page is available, but automatic AI slide generation and exporting are still being developed.',
      },
    ],
  },
  {
    title: 'Help and Support',
    questions: [
      {
        question: 'What should I do if something is not working?',
        answer:
          'If you experience a problem, visit our Contact page and explain what happened. Include enough information to help us understand the issue.',
      },
      {
        question: 'How can I contact the Study Forge AI team?',
        answer:
          'You can visit our Contact page to find the available ways to get in touch with the team.',
      },
      {
        question: 'Will Study Forge AI get new features?',
        answer:
          'Yes! Study Forge AI is continuously being developed, with the goal of adding improvements and useful tools for students over time.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PublicNavbar />

      <main className="sf-container py-12 sm:py-16">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <span className="sf-label">HELP CENTRE</span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-5 text-base leading-8 text-[var(--muted)] sm:text-lg">
            Have questions about Study Forge AI? Find answers about our
            platform, features, accounts, and support below.
          </p>
        </section>

        {/* FAQ sections */}
        <div className="mx-auto mt-14 max-w-4xl space-y-12">
          {faqSections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-5 text-2xl font-bold">
                {section.title}
              </h2>

              <div className="space-y-4">
                {section.questions.map((faq) => (
                  <details
                    key={faq.question}
                    className="sf-card group p-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                      <span>{faq.question}</span>

                      <span className="text-xl text-[var(--muted)] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>

                    <p className="mt-4 border-t border-[var(--border)] pt-4 text-sm leading-7 text-[var(--muted)]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Contact CTA */}
        <section className="sf-card mx-auto mt-16 max-w-4xl p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Still have questions?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
            We are here to help. Visit our Contact page if you need
            assistance or have a question that was not answered above.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>

            <Link href="/features" className="btn-secondary">
              Explore Features
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-[var(--border)] pt-8 text-center">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/features" className="hover:underline">Features</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/pricing" className="hover:underline">Pricing</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>

          <p className="mt-6 text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} Study Forge AI. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}