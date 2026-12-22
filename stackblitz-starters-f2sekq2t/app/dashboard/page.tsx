'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

const quickTools = [
  { icon: '🧠', title: 'AI Tutor', description: 'Get help understanding difficult topics.' },
  { icon: '📚', title: 'Study Guides', description: 'Create organized study materials.' },
  { icon: '📝', title: 'My Notes', description: 'Keep your learning notes together.' },
  { icon: '📊', title: 'Slides', description: 'Turn learning materials into presentations.' },
];

export default function Dashboard() {
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [userName, setUserName] = useState('Student');
  const [grade, setGrade] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadDashboard() {
      const { data, error } = await supabase.auth.getUser();

      if (!mounted) return;

      if (error || !data.user) {
        router.replace('/login');
        return;
      }

      const profile = data.user.user_metadata;

      setUserName(
        typeof profile.full_name === 'string' && profile.full_name.trim()
          ? profile.full_name.trim()
          : 'Student'
      );

      setGrade(
        typeof profile.grade === 'string' ? profile.grade : ''
      );

      setSubjects(
        Array.isArray(profile.subjects) ? profile.subjects : []
      );

      setChecking(false);
    }

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, [router]);

  async function handleSignOut() {
    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setSigningOut(false);
      alert('Unable to sign out. Please try again.');
      return;
    }

    router.replace('/');
  }

  if (checking) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Loading your dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">
              YOUR LEARNING SPACE
            </p>
            <h1 className="text-3xl md:text-4xl font-bold">
              Hey, {userName}! 👋
            </h1>
            <p className="text-slate-500 mt-2">
              What would you like to accomplish today?
            </p>
          </div>

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="btn-secondary"
          >
            {signingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="sf-card">
            <p className="text-sm text-slate-500">My Grade</p>
            <div className="text-2xl font-bold mt-3">
              {grade ? `Grade ${grade}` : 'Not set yet'}
            </div>
            <button
              onClick={() => router.push('/dashboard/profile')}
              className="text-sm text-blue-600 font-semibold mt-3"
            >
              {grade ? 'Edit profile →' : 'Set your grade →'}
            </button>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">My Subjects</p>
            <div className="text-2xl font-bold mt-3">
              {subjects.length}
            </div>
            <p className="text-sm text-slate-400 mt-2">
              Subjects in your profile.
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">Upcoming Work</p>
            <div className="text-2xl font-bold mt-3">Stay prepared</div>
            <p className="text-sm text-slate-400 mt-2">
              Keep track of your deadlines.
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">Learning Progress</p>
            <div className="text-2xl font-bold mt-3">Your journey</div>
            <p className="text-sm text-slate-400 mt-2">
              Your achievements will appear here.
            </p>
          </div>

        </section>

        <section className="sf-card mb-8">
          <h2 className="text-xl font-bold mb-4">My Subjects</h2>

          {subjects.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {subjects.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full bg-blue-50 text-blue-700 px-4 py-2 text-sm font-semibold"
                >
                  {subject}
                </span>
              ))}
            </div>
          ) : (
            <div>
              <p className="text-sm text-slate-500 mb-3">
                You haven't added any subjects yet.
              </p>
              <button
                onClick={() => router.push('/dashboard/profile')}
                className="text-blue-600 font-semibold text-sm"
              >
                Add subjects →
              </button>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

          <div className="xl:col-span-2 sf-card">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">Today's Agenda</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your daily study schedule.
                </p>
              </div>
              <span className="text-2xl">📅</span>
            </div>

            <div className="rounded-xl bg-blue-50 p-6">
              <h3 className="font-semibold text-blue-900">
                Make today count!
              </h3>
              <p className="text-sm text-blue-800 mt-2">
                Your daily tasks and study sessions will appear here
                when you start using your planner.
              </p>
            </div>

            <div className="text-center py-8">
              <p className="font-semibold">Your agenda is empty</p>
              <p className="text-sm text-slate-500 mt-2">
                Your scheduled activities will show up here.
              </p>
            </div>
          </div>

          <div className="sf-card">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">Upcoming Deadlines</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Tests and assignments.
                </p>
              </div>
              <span className="text-2xl">🎯</span>
            </div>

            <div className="text-center py-10">
              <div className="text-4xl mb-4">📚</div>
              <p className="font-semibold">Nothing scheduled</p>
              <p className="text-sm text-slate-500 mt-2">
                Your upcoming schoolwork will appear here.
              </p>
            </div>
          </div>

        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold">Your Learning Tools</h2>
            <p className="text-slate-500 mt-1">
              Everything you need to make learning easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {quickTools.map((tool) => (
              <div className="sf-card" key={tool.title}>
                <div className="text-3xl mb-4">{tool.icon}</div>
                <h3 className="font-bold text-lg">{tool.title}</h3>
                <p className="text-sm mt-2">{tool.description}</p>
                <p className="text-xs text-blue-600 font-semibold mt-5">
                  Coming soon
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center text-sm text-slate-400 mt-12">
          Study Forge AI · Your potential, forged through learning.
        </footer>

      </div>
    </main>
  );
}
