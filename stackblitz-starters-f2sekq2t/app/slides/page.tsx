
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SlidesPage() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Science');
  const [grade, setGrade] = useState('Grade 8');
  const [topic, setTopic] = useState('');
  const [slideCount, setSlideCount] = useState('10');
  const [style, setStyle] = useState('Modern');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // AI presentation generation will be connected later.
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 md:py-10">
      <div className="sf-container max-w-6xl">

        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
            style={{ color: 'var(--primary)' }}
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Header */}
        <section className="mb-10">
          <p
            className="mb-2 text-sm font-bold tracking-wider"
            style={{ color: 'var(--primary)' }}
          >
            STUDY FORGE AI
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Presentation Slides 📊
          </h1>

          <p className="mt-3 max-w-2xl">
            Create organized presentations for your school projects,
            assignments and classroom presentations.
          </p>
        </section>

        {/* Presentation Form */}
        <section className="sf-card p-5 sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              ✨
            </div>

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Create a Presentation
              </h2>

              <p className="mt-1 text-sm">
                Customize your presentation before generating it.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Title */}
            <div>
              <label className="sf-label mb-2 block">
                Presentation Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your presentation title"
                className="sf-input"
                required
              />
            </div>

            {/* Subject and Grade */}
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="sf-label mb-2 block">
                  Subject
                </label>

                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="sf-input"
                >
                  <option>Science</option>
                  <option>Mathematics</option>
                  <option>English</option>
                  <option>Social Studies</option>
                  <option>History</option>
                  <option>Biology</option>
                  <option>Chemistry</option>
                  <option>Physics</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="sf-label mb-2 block">
                  Grade Level
                </label>

                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="sf-input"
                >
                  {[
                    'Grade 6',
                    'Grade 7',
                    'Grade 8',
                    'Grade 9',
                    'Grade 10',
                    'Grade 11',
                    'Grade 12',
                  ].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Topic */}
            <div>
              <label className="sf-label mb-2 block">
                Presentation Topic and Instructions
              </label>

              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Describe what your presentation should cover. Include important information, lessons or instructions from your teacher."
                rows={6}
                className="sf-input resize-y"
                required
              />
            </div>

            {/* Slide Count and Style */}
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="sf-label mb-2 block">
                  Number of Slides
                </label>

                <select
                  value={slideCount}
                  onChange={(e) => setSlideCount(e.target.value)}
                  className="sf-input"
                >
                  <option value="5">5 Slides</option>
                  <option value="8">8 Slides</option>
                  <option value="10">10 Slides</option>
                  <option value="12">12 Slides</option>
                  <option value="15">15 Slides</option>
                  <option value="20">20 Slides</option>
                </select>
              </div>

              <div>
                <label className="sf-label mb-2 block">
                  Presentation Style
                </label>

                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="sf-input"
                >
                  <option>Modern</option>
                  <option>Professional</option>
                  <option>Creative</option>
                  <option>Minimalist</option>
                  <option>Academic</option>
                </select>
              </div>
            </div>

            {/* Generate */}
            <button
              type="submit"
              disabled={!title.trim() || !topic.trim()}
              className="btn-primary w-full"
            >
              Generate Presentation ✨
            </button>
          </form>

          {/* Future Features */}
          <div
            className="mt-7 rounded-xl p-4 text-sm"
            style={{
              backgroundColor: 'var(--muted-background)',
              color: 'var(--muted)',
            }}
          >
            <strong style={{ color: 'var(--foreground)' }}>
              Coming next:
            </strong>{' '}
            AI slide generation, presentation editing, image suggestions,
            and PowerPoint/PDF export.
          </div>
        </section>

        {/* Exit Navigation */}
        <div className="mt-10 pb-4 text-center">
          <Link href="/dashboard" className="btn-secondary">
            ← Exit Slides
          </Link>
        </div>

      </div>
    </main>
  );
}
