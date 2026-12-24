
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function StudyGuidesPage() {
  const [grade, setGrade] = useState('Grade 8');
  const [subject, setSubject] = useState('Science');
  const [difficulty, setDifficulty] = useState('Medium');
  const [guideType, setGuideType] = useState('Complete Study Guide');
  const [questionCount, setQuestionCount] = useState('10 Questions');
  const [topics, setTopics] = useState('');

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 md:py-10">
      <div className="sf-container mx-auto max-w-6xl space-y-8">

        {/* Header */}
        <section>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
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
              Exit Study Guides →
            </Link>
          </div>

          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
            Study Forge AI · Learning Workspace
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Study Guides <span aria-hidden="true">📚</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Build organized study materials, printable cheat sheets and
            practice quizzes to prepare confidently for your tests.
          </p>
        </section>

        {/* Learning Materials */}
        <section className="sf-card rounded-2xl p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-2xl">
              📂
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Your Learning Materials
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Keep your class materials ready for studying.
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--muted-bg)] px-5 py-10 text-center transition hover:border-[var(--primary)]">
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--card)] text-3xl">
              ⬆️
            </span>

            <span className="font-bold">
              Choose files to upload
            </span>

            <span className="mt-2 text-sm text-[var(--muted)]">
              Select PDFs, documents, worksheets or presentations
            </span>

            <span className="mt-1 text-xs text-[var(--muted)]">
              PDF · DOC · DOCX · PPT · PPTX · TXT
            </span>

            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
              className="hidden"
            />
          </label>

          <p className="mt-4 text-xs text-[var(--muted)]">
            Document processing will be connected during the integration phase.
          </p>
        </section>

        {/* Customize Learning */}
        <section className="sf-card rounded-2xl p-5 sm:p-7">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
              Personalize
            </p>
            <h2 className="text-xl font-bold">
              Customize Your Learning
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Set your grade and subject to organize your study materials.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="sf-label mb-2 block" htmlFor="grade">
                Grade Level
              </label>

              <select
                id="grade"
                className="sf-input w-full rounded-xl px-4 py-3"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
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
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="sf-label mb-2 block" htmlFor="subject">
                Subject
              </label>

              <select
                id="subject"
                className="sf-input w-full rounded-xl px-4 py-3"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {[
                  'Mathematics',
                  'Science',
                  'English',
                  'Social Studies',
                  'History',
                  'Biology',
                  'Chemistry',
                  'Physics',
                  'Other',
                ].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Study Guide Generator */}
        <section className="sf-card rounded-2xl p-5 sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-2xl">
              📖
            </div>

            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                Study smarter
              </p>
              <h2 className="text-xl font-bold sm:text-2xl">
                Study Guide Generator
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Choose the format that works best for your studying.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="sf-label mb-2 block" htmlFor="guide-type">
                Study Guide Type
              </label>

              <select
                id="guide-type"
                className="sf-input w-full rounded-xl px-4 py-3"
                value={guideType}
                onChange={(e) => setGuideType(e.target.value)}
              >
                <option>Complete Study Guide</option>
                <option>Chapter-by-Chapter Guide</option>
                <option>Lesson-by-Lesson Guide</option>
                <option>One-Page Cheat Sheet</option>
                <option>Short Revision Notes</option>
              </select>
            </div>

            <div>
              <label className="sf-label mb-2 block" htmlFor="topics">
                Topics and Lessons
              </label>

              <textarea
                id="topics"
                className="sf-input w-full resize-y rounded-xl px-4 py-4 leading-7"
                rows={5}
                value={topics}
                onChange={(e) => setTopics(e.target.value)}
                placeholder="Enter your unit, chapters, lessons or topics..."
              />
            </div>
          </div>

          <button
            type="button"
            disabled={!topics.trim()}
            className="btn-primary mt-6 w-full rounded-xl py-3.5 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate Study Guide ✨
          </button>

          <p className="mt-3 text-center text-xs text-[var(--muted)]">
            AI generation and document export will be connected in a later phase.
          </p>
        </section>

        {/* Practice Quiz */}
        <section className="sf-card rounded-2xl p-5 sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--muted-bg)] text-2xl">
              🎯
            </div>

            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                Test your knowledge
              </p>
              <h2 className="text-xl font-bold sm:text-2xl">
                Practice Quiz
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Prepare for tests and identify topics to review.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="sf-label mb-2 block" htmlFor="difficulty">
                Difficulty
              </label>

              <select
                id="difficulty"
                className="sf-input w-full rounded-xl px-4 py-3"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>

            <div>
              <label className="sf-label mb-2 block" htmlFor="question-count">
                Number of Questions
              </label>

              <select
                id="question-count"
                className="sf-input w-full rounded-xl px-4 py-3"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
              >
                <option>5 Questions</option>
                <option>10 Questions</option>
                <option>15 Questions</option>
                <option>20 Questions</option>
              </select>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted-bg)] p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--card)] text-xl">
                📚
              </div>
              <h3 className="font-bold">Entire Unit</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Practice questions covering everything you have learned.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted-bg)] p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--card)] text-xl">
                🔁
              </div>
              <h3 className="font-bold">Incorrect Answers</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Review questions you previously answered incorrectly.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary mt-7 w-full rounded-xl py-3.5 font-semibold"
          >
            Generate Practice Quiz ✨
          </button>

          <p className="mt-3 text-center text-xs text-[var(--muted)]">
            Quiz generation, scoring and answer explanations will be connected during AI integration.
          </p>
        </section>

        {/* Footer */}
        <footer className="pb-4 text-center">
          <p className="mb-4 text-xs text-[var(--muted)]">
            Study Forge AI · Your personal learning workspace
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
