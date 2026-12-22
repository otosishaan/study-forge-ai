
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [validSession, setValidSession] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function checkSession() {
      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        setError('This password reset link is invalid or has expired. Please request a new one.');
        setCheckingSession(false);
        return;
      }

      setValidSession(true);
      setCheckingSession(false);
    }

    checkSession();
  }, []);

  async function handlePasswordReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError('');
    setMessage('');

    if (password.length < 8) {
      setError('Your password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage('Your password has been updated successfully! Redirecting to sign in...');

    setTimeout(() => {
      router.push('/login');
    }, 2500);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold">
              Study Forge <span className="text-blue-600">AI</span>
            </h1>
          </Link>

          <p className="text-slate-500 mt-3">
            Create a new password for your account.
          </p>
        </div>

        <div className="sf-card p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-2">
            Reset Password
          </h2>

          {checkingSession ? (
            <p className="text-slate-500 mt-5">
              Checking your reset link...
            </p>
          ) : !validSession ? (
            <div className="space-y-5">
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>

              <Link
                href="/forgot-password"
                className="btn-primary w-full block text-center"
              >
                Request a New Reset Link
              </Link>
            </div>
          ) : (
            <>
              <p className="text-slate-500 mb-7">
                Choose a new password below.
              </p>

              <form onSubmit={handlePasswordReset} className="space-y-5">
                <div>
                  <label className="sf-label block mb-2">
                    New password
                  </label>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="sf-input"
                    minLength={8}
                    required
                  />
                </div>

                <div>
                  <label className="sf-label block mb-2">
                    Confirm new password
                  </label>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter your new password again"
                    className="sf-input"
                    minLength={8}
                    required
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    {error}
                  </p>
                )}

                {message && (
                  <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full"
                >
                  {loading ? 'Updating Password...' : 'Update Password'}
                </button>
              </form>
            </>
          )}

          <div className="border-t border-slate-100 mt-7 pt-6 text-center">
            <Link
              href="/login"
              className="text-sm text-blue-600 font-semibold hover:underline"
            >
              ← Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
