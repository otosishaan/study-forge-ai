
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

type Theme = 'light' | 'dark';

type AccountInfo = {
  email: string;
  createdAt: string;
  fullName: string;
  grade: string;
  subjects: string[];
};

export default function SettingsPage() {
  const router = useRouter();

  const [theme, setTheme] = useState<Theme>('light');
  const [saved, setSaved] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [account, setAccount] = useState<AccountInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('study-forge-theme');

    const initialTheme: Theme =
      savedTheme === 'dark' ? 'dark' : 'light';

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;

    async function loadAccount() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace('/login');
        return;
      }

      const user = data.user;
      const profile = user.user_metadata || {};

      setAccount({
        email: user.email || 'Not available',
        createdAt: user.created_at
          ? new Date(user.created_at).toLocaleDateString()
          : 'Not available',
        fullName:
          typeof profile.full_name === 'string'
            ? profile.full_name
            : typeof profile.name === 'string'
              ? profile.name
              : '',
        grade:
          typeof profile.grade === 'string'
            ? profile.grade
            : '',
        subjects: Array.isArray(profile.subjects)
          ? profile.subjects.filter(
              (subject: unknown): subject is string =>
                typeof subject === 'string'
            )
          : [],
      });

      setLoading(false);
    }

    loadAccount();
  }, [router]);

  function changeTheme(newTheme: Theme) {
    setTheme(newTheme);
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem('study-forge-theme', newTheme);
    setSaved(true);
  }

  if (loading) {
    return (
      <main
        className="min-h-screen p-6 md:p-10"
        style={{
          background: 'var(--background)',
          color: 'var(--foreground)',
        }}
      >
        <p style={{ color: 'var(--muted)' }}>
          Loading your settings...
        </p>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen p-6 md:p-10"
      style={{
        background: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => router.push('/dashboard')}
          className="font-semibold mb-8 hover:underline"
          style={{ color: 'var(--primary)' }}
        >
          ← Back to Dashboard
        </button>

        {/* Page Heading */}
        <div className="mb-8">
          <p
            className="text-sm font-semibold mb-2"
            style={{ color: 'var(--primary)' }}
          >
            PREFERENCES
          </p>

          <h1 className="text-3xl font-bold">
            Settings
          </h1>

          <p
            className="mt-2"
            style={{ color: 'var(--muted)' }}
          >
            Manage your account and customize your Study Forge AI experience.
          </p>
        </div>

        {/* Personal Profile */}
        <section className="sf-card mb-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">👤</span>

            <div>
              <h2 className="text-xl font-bold">
                Personal Profile
              </h2>

              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Your school information and learning preferences.
              </p>
            </div>
          </div>

          <div
            className="rounded-xl p-4 mb-5"
            style={{ background: 'var(--muted-background)' }}
          >
            <div className="mb-4">
              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Student Name
              </p>
              <p className="font-semibold">
                {account?.fullName || 'Not provided'}
              </p>
            </div>

            <div className="mb-4">
              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Grade
              </p>
              <p className="font-semibold">
                {account?.grade
                  ? `Grade ${account.grade}`
                  : 'Not selected'}
              </p>
            </div>

            <div>
              <p
                className="text-sm mb-2"
                style={{ color: 'var(--muted)' }}
              >
                Subjects
              </p>

              {account?.subjects.length ? (
                <div className="flex flex-wrap gap-2">
                  {account.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-full px-3 py-1 text-sm font-medium"
                      style={{
                        background: 'var(--card)',
                        color: 'var(--primary)',
                      }}
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="font-semibold">
                  No subjects selected
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => router.push('/dashboard/profile')}
            className="btn-primary w-full"
          >
            Edit Student Profile →
          </button>
        </section>

        {/* Account Information */}
        <section className="sf-card mb-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">🔐</span>

            <div>
              <h2 className="text-xl font-bold">
                Account Information
              </h2>

              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Information about your Study Forge AI account.
              </p>
            </div>
          </div>

          <div
            className="rounded-xl p-4 space-y-4"
            style={{ background: 'var(--muted-background)' }}
          >
            {/* Private Email Address */}
            <div>
              <p
                className="text-sm mb-2"
                style={{ color: 'var(--muted)' }}
              >
                Email Address
              </p>

              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold break-all">
                  {showEmail
                    ? account?.email
                    : `${account?.email?.slice(0, 3) || ''}***`}
                </p>

                <button
                  type="button"
                  onClick={() => setShowEmail((current) => !current)}
                  aria-label={
                    showEmail
                      ? 'Hide email address'
                      : 'Show email address'
                  }
                  title={
                    showEmail
                      ? 'Hide email address'
                      : 'Show email address'
                  }
                  className="shrink-0 rounded-lg p-2 transition hover:opacity-75"
                  style={{
                    color: 'var(--primary)',
                    background: 'var(--card)',
                  }}
                >
                  {showEmail ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div>
              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Account Created
              </p>

              <p className="font-semibold">
                {account?.createdAt}
              </p>
            </div>
          </div>
        </section>

        {/* Appearance Settings */}
        <section className="sf-card mb-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">🎨</span>

            <div>
              <h2 className="text-xl font-bold">
                Appearance
              </h2>

              <p
                className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Choose your preferred website theme.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Light Mode */}
            <button
              type="button"
              onClick={() => changeTheme('light')}
              aria-pressed={theme === 'light'}
              className="rounded-2xl border-2 p-5 text-left transition-all duration-200"
              style={{
                background:
                  theme === 'light'
                    ? 'var(--muted-background)'
                    : 'var(--card)',
                borderColor:
                  theme === 'light'
                    ? 'var(--primary)'
                    : 'var(--border)',
                color: 'var(--foreground)',
              }}
            >
              <span className="text-3xl">☀️</span>

              <h3 className="font-bold mt-3">
                Light Mode
              </h3>

              <p
                className="text-sm mt-1"
                style={{ color: 'var(--muted)' }}
              >
                Bright backgrounds and dark text.
              </p>

              {theme === 'light' && (
                <p
                  className="text-sm font-semibold mt-3"
                  style={{ color: 'var(--primary)' }}
                >
                  ✓ Currently selected
                </p>
              )}
            </button>

            {/* Dark Mode */}
            <button
              type="button"
              onClick={() => changeTheme('dark')}
              aria-pressed={theme === 'dark'}
              className="rounded-2xl border-2 p-5 text-left transition-all duration-200"
              style={{
                background:
                  theme === 'dark'
                    ? 'var(--muted-background)'
                    : 'var(--card)',
                borderColor:
                  theme === 'dark'
                    ? 'var(--primary)'
                    : 'var(--border)',
                color: 'var(--foreground)',
              }}
            >
              <span className="text-3xl">🌙</span>

              <h3 className="font-bold mt-3">
                Dark Mode
              </h3>

              <p
                className="text-sm mt-1"
                style={{ color: 'var(--muted)' }}
              >
                Dark backgrounds and light text.
              </p>

              {theme === 'dark' && (
                <p
                  className="text-sm font-semibold mt-3"
                  style={{ color: 'var(--primary)' }}
                >
                  ✓ Currently selected
                </p>
              )}
            </button>
          </div>

          {saved && (
            <p
              className="text-sm font-medium mt-5"
              style={{ color: 'var(--success)' }}
            >
              ✓ Your appearance preference has been saved!
            </p>
          )}
        </section>

      </div>
    </main>
  );
}
