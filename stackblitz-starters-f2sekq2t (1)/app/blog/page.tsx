import type { Metadata } from 'next';
import Link from 'next/link';
import PublicNavbar from '@/components/PublicNavbar';

export const metadata: Metadata = {
  title: 'Study Forge AI Blog | Study Tips, Learning & Productivity',
  description:
    'Explore practical study tips, homework organization strategies, exam preparation advice, productivity ideas, and learning resources for students.',

  alternates: {
    canonical: 'https://study-forge-ai-gamma.vercel.app/blog',
  },

  openGraph: {
    title: 'Study Forge AI Blog | Learn Better. Study Smarter.',
    description:
      'Discover helpful study strategies, productivity advice, learning tips, and ways to make schoolwork more manageable.',
    url: 'https://study-forge-ai-gamma.vercel.app/blog',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },
};

const articles = [
  {
    category: 'STUDY TIPS',
    title: '7 Ways to Make Your Study Sessions More Effective',
    description:
      'Learn practical strategies to stay focused, organize your study time, and get more out of every learning session.',
    readTime: '5 min read',
    number: '01',
    content: [
      'Set a clear goal for each study session.',
      'Break large assignments into smaller tasks.',
      'Use active recall to practise remembering information.',
      'Take short breaks to maintain your concentration.',
      'Keep your study space organized.',
      'Remove distractions whenever possible.',
      'Review what you learned before finishing.',
    ],
  },
  {
    category: 'ORGANIZATION',
    title: 'How to Stay on Top of Your Homework',
    description:
      'Discover how planning ahead, tracking assignments, and setting priorities can make schoolwork easier to manage.',
    readTime: '4 min read',
    number: '02',
    content: [
      'Write down every assignment and its due date.',
      'Prioritize tasks based on deadlines and importance.',
      'Break bigger assignments into manageable steps.',
      'Check your planner regularly.',
      'Give yourself enough time to complete your work.',
    ],
  },
  {
    category: 'EXAM PREPARATION',
    title: 'How to Prepare for a Test Without Last-Minute Stress',
    description:
      'Build a realistic revision routine and use effective study methods to feel more prepared for assessments.',
    readTime: '6 min read',
    number: '03',
    content: [
      'Start reviewing material early.',
      'Organize topics into smaller sections.',
      'Practise recalling information without looking at your notes.',
      'Review mistakes and understand why they happened.',
      'Get enough rest before your assessment.',
    ],
  },
  {
    category: 'PRODUCTIVITY',
    title: 'Why Breaking Big Tasks Into Smaller Steps Works',
    description:
      'A large assignment can feel overwhelming. Learn how smaller goals can help you make steady progress.',
    readTime: '4 min read',
    number: '04',
    content: [
      'Identify the final goal of your assignment.',
      'Divide it into smaller tasks.',
      'Set a realistic deadline for each task.',
      'Complete one step at a time.',
      'Review your progress as you go.',
    ],
  },
  {
    category: 'LEARNING',
    title: 'Active Recall vs. Rereading: Study Smarter',
    description:
      'Understand the difference between reviewing information and actively practising what you remember.',
    readTime: '5 min read',
    number: '05',
    content: [
      'Rereading helps you become familiar with information.',
      'Active recall involves trying to remember information without looking.',
      'Use flashcards or practice questions to test your understanding.',
      'Check your answers and revisit topics you find difficult.',
    ],
  },
  {
    category: 'STUDY FORGE AI',
    title: 'Getting Started With Study Forge AI',
    description:
      'Explore the platform and learn how its study and organization tools can support your school routine.',
    readTime: '3 min read',
    number: '06',
    content: [
      'Explore the available study tools.',
      'Use My Notes to organize your learning materials.',
      'Add assignments and deadlines to your Study Planner.',
      'Keep important documents in My Resources.',
      'Explore other tools as their functionality becomes available.',
    ],
  },
];

export default function BlogPage() {
  return (
    <>
      <PublicNavbar />

      <main className="sf-container py-12 sm:py-16">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <span className="sf-label">THE STUDY FORGE BLOG</span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Learn Better. Study Smarter.
          </h1>

          <p className="mt-5 text-base leading-8 text-[var(--muted)] sm:text-lg">
            Explore study strategies, productivity advice, learning tips,
            and helpful ideas to make your school experience better.
          </p>
        </section>

        {/* Featured article */}
        <section className="sf-card mt-14 overflow-hidden p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="sf-label">FEATURED ARTICLE</span>
            <span className="text-sm text-[var(--muted)]">
              {articles[0].readTime}
            </span>
          </div>

          <h2 className="mt-5 max-w-2xl text-3xl font-bold sm:text-4xl">
            {articles[0].title}
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
            {articles[0].description}
          </p>

          <Link
            href="/blog/7-ways-to-study-effectively"
            className="btn-primary mt-7 inline-block"
          >
            Read Featured Article
          </Link>
        </section>

        {/* Article collection */}
        <section className="mt-16">
          <div className="mb-8">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Explore Our Articles
            </h2>

            <p className="mt-2 text-[var(--muted)]">
              Helpful ideas for every part of your learning journey.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.number}
                className="sf-card flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="sf-label">
                    {article.category}
                  </span>

                  <span className="text-sm text-[var(--muted)]">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug">
                  {article.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                  {article.description}
                </p>

                <Link
                  href={
                    article.number === '01'
                      ? '/blog/7-ways-to-study-effectively'
                      : '/blog'
                  }
                  className="mt-6 font-semibold text-[var(--primary)] hover:underline"
                >
                  {article.number === '01' ? 'Read article →' : 'Explore blog →'}
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="sf-card mt-16 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Make Your Next Study Session Count
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
            Put these ideas into practice with the tools available
            on Study Forge AI.
          </p>

          <Link href="/features" className="btn-primary mt-7 inline-block">
            Explore Study Tools
          </Link>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-[var(--border)] pt-8 text-center">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/features" className="hover:underline">Features</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/faq" className="hover:underline">FAQ</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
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