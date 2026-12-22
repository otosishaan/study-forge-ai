'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

const subjectOptions = [
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'French',
  'History',
  'Geography',
  'Computer Science',
  'Art',
  'Physical Education',
];

export default function StudentProfile() {
  const router = useRouter();

  const [grade, setGrade] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace('/login');
        return;
      }

      const profile = data.user.user_metadata;

      setGrade(typeof profile.grade === 'string' ? profile.grade : '');
      setSubjects(
        Array.isArray(profile.subjects) ? profile.subjects : []
      );

      setLoading(false);
    }

    loadProfile();
  }, [router]);

  function toggleSubject(subject: string) {
    setSubjects((current) =>
      current.includes(subject)
        ? current.filter((item) => item !== subject)
        : [...current, subject]
    );
  }

  async function saveProfile() {
    if (!grade) {
      setMessage('Please select your grade.');
      return;
    }

    setSaving(true);
    setMessage('');

    const { error } = await supabase.auth.updateUser({
      data: {
        grade,
        subjects,
      },
    });

    setSaving(false);

    if (error) {
      setMessage('Unable to save your profile. Please try again.');
      return;
    }

    setMessage('Your student profile has been saved!');
  }

  if (loading) {
    return (
      <main className="p-10">
        <p className="text-slate-500">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => router.push('/dashboard')}
          className="text-blue-600 font-semibold mb-8"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            STUDENT SETTINGS
          </p>
          <h1 className="text-3xl font-bold">
            My Student Profile
          </h1>
          <p className="text-slate-500 mt-2">
            Tell Study Forge AI about your school learning needs.
          </p>
        </div>

        <section className="sf-card mb-6">
          <h2 className="text-xl font-bold mb-2">
            What grade are you in?
          </h2>
          <p className="text-sm text-slate-500 mb-5">
            This helps us personalize your learning materials.
          </p>

          <select
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            className="sf-input"
          >
            <option value="">Select your grade</option>
            {Array.from({ length: 12 }, (_, index) => (
              <option key={index + 1} value={String(index + 1)}>
                Grade {index + 1}
              </option>
            ))}
          </select>
        </section>

        <section className="sf-card mb-6">
          <h2 className="text-xl font-bold mb-2">
            What subjects do you study?
          </h2>
          <p className="text-sm text-slate-500 mb-5">
            Select all the subjects that apply.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {subjectOptions.map((subject) => (
              <label
                key={subject}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={subjects.includes(subject)}
                  onChange={() => toggleSubject(subject)}
                  className="h-4 w-4 accent-blue-600"
                />
                <span className="text-sm font-medium">
                  {subject}
                </span>
              </label>
            ))}
          </div>
        </section>

        <button
          onClick={saveProfile}
          disabled={saving}
          className="btn-primary w-full"
        >
          {saving ? 'Saving Profile...' : 'Save My Profile'}
        </button>

        {message && (
          <p className="text-sm text-center mt-4 text-blue-600">
            {message}
          </p>
        )}

      </div>
    </main>
  );
}
