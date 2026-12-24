
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function TutorPage() {
  const [subject, setSubject] = useState('General');
  const [question, setQuestion] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // AI integration will be added in a later development step.
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 md:py-10">
      <div className="sf-container mx-auto max-w-5xl">

        {/* Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
          >
            ← Back to Dashboard
          </Link>

          <Link
            href="/dashboard"
            className="text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            Exit AI Tutor →
          </Link>
        </div>

        {/* Header */}
        <header className="mb-9">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
            Study Forge AI · Learning Assistant
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            AI Tutor <span aria-hidden="true">🧠</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Get help understanding difficult subjects, working through
            problems, and learning new concepts at your own pace.
          </p>
        </header>

        {/* Main Tutor Card */}
        <section className="sf-card overflow-hidden rounded-2xl">

          {/* Card Header */}
          <div className="border-b border-[var(--border)] p-5 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-3xl">
                ✨
              </div>

              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  Your personal learning space
                </p>

                <h2 className="text-xl font-bold sm:text-2xl">
                  What would you like to learn?
                </h2>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  Choose a subject and enter your question below.
                </p>
              </div>
            </div>
          </div>

          {/* Question Form */}
          <div className="p-5 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label
                  className="sf-label mb-2 block"
                  htmlFor="tutor-subject"
                >
                  Choose a subject
                </label>

                <select
                  id="tutor-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="sf-input w-full rounded-xl px-4 py-3"
                >
                  <option>General</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                  <option>Social Studies</option>
                  <option>History</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    className="sf-label"
                    htmlFor="tutor-question"
                  >
                    Your question
                  </label>

                  <span className="text-xs text-[var(--muted)]">
                    {question.length.toLocaleString()} characters
                  </span>
                </div>

                <textarea
                  id="tutor-question"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="For example: Can you explain how fractions work?"
                  rows={7}
                  className="sf-input w-full resize-y rounded-xl px-4 py-4 leading-7"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={!question.trim()}
                className="btn-primary w-full rounded-xl py-3.5 font-semibold sm:w-auto sm:px-8 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Ask AI Tutor ✨
              </button>
            </form>
          </div>
        </section>

        {/* Learning Features */}
        <section className="mt-7">
          <h2 className="mb-4 text-lg font-bold">
            Your Learning Assistant
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sf-card rounded-2xl p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--muted-bg)] text-xl">
                📘
              </div>
              <h3 className="font-bold">Understand Concepts</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Learn difficult topics through clear explanations.
              </p>
            </div>

            <div className="sf-card rounded-2xl p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--muted-bg)] text-xl">
                🧩
              </div>
              <h3 className="font-bold">Step-by-Step Help</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Work through challenging problems one step at a time.
              </p>
            </div>

            <div className="sf-card rounded-2xl p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--muted-bg)] text-xl">
                🎯
              </div>
              <h3 className="font-bold">Study Support</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Prepare for homework, assignments, and upcoming tests.
              </p>
            </div>
          </div>
        </section>

        {/* Future Integration Notice */}
        <section className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--muted-bg)] p-5">
          <div className="flex items-start gap-3">
            <span className="text-xl" aria-hidden="true">🚀</span>

            <div>
              <h2 className="font-bold">
                More learning features coming
              </h2>

              <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                AI-powered explanations, personalized responses,
                step-by-step assistance, and voice tutoring will be
                connected during the AI integration phases.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pb-4 pt-8 text-center">
          <p className="mb-4 text-xs text-[var(--muted)]">
            Study Forge AI · Learn something new every day.
          </p>

          <Link
            href="/dashboard"
            className="btn-secondary inline-flex rounded-xl px-5 py-3 font-semibold"
          >
            ← Return to Dashboard
          </Link>
        </footer>

      </div>
    </main>
  );
}
