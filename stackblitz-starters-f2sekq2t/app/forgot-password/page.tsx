'use client';

import Link from 'next/link';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage('');
    setError('');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      'If an account exists with that email, a password reset link will be sent. Please check your inbox.'
    );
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
            Let's get you back to learning.
          </p>
        </div>

        <div className="sf-card p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-2">
            Forgot your password?
          </h2>

          <p className="text-slate-500 mb-7">
            Enter your account email and we'll send you a password reset link.
          </p>

          <form onSubmit={handleReset} className="space-y-5">
            <div>
              <label className="sf-label block mb-2">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="sf-input"
                required
              />
            </div>

            {message && (
              <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg">
                {message}
              </p>
            )}

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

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
