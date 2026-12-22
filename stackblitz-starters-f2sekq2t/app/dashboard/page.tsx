'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

type StudyTask = {
  id: string;
  title: string;
  task_type: string;
  subject: string | null;
  due_date: string | null;
  notes: string | null;
  completed: boolean;
  priority: 'green' | 'yellow' | 'red';
};

const quickTools = [
  {
    icon: '🧠',
    title: 'AI Tutor',
    description: 'Get help understanding difficult topics.',
    available: false,
  },
  {
    icon: '📚',
    title: 'Study Guides',
    description: 'Create organized study materials.',
    available: false,
  },
  {
    icon: '📝',
    title: 'My Notes',
    description: 'Keep your learning notes together.',
    available: false,
  },
  {
    icon: '📊',
    title: 'Slides',
    description: 'Turn learning materials into presentations.',
    available: false,
  },
];

function getLocalDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    undefined,
    { month: 'short', day: 'numeric', year: 'numeric' }
  );
}

export default function Dashboard() {
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [userName, setUserName] = useState('Student');
  const [grade, setGrade] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [taskError, setTaskError] = useState('');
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

      const profile = data.user.user_metadata || {};

      setUserName(
        typeof profile.full_name === 'string' &&
        profile.full_name.trim()
          ? profile.full_name.trim()
          : 'Student'
      );

      setGrade(
        typeof profile.grade === 'string'
          ? profile.grade
          : ''
      );

      setSubjects(
        Array.isArray(profile.subjects)
          ? profile.subjects.filter(
              (subject: unknown): subject is string =>
                typeof subject === 'string'
            )
          : []
      );

      const { data: taskData, error: taskLoadError } =
        await supabase
          .from('study_tasks')
          .select('*')
          .order('due_date', {
            ascending: true,
            nullsFirst: false,
          });

      if (!mounted) return;

      if (taskLoadError) {
        setTaskError('Unable to load your planner information.');
      } else {
        setTasks((taskData || []) as StudyTask[]);
      }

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
        <p className="text-slate-500">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  const today = getLocalDate();

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  const remainingTasks = tasks.filter(
    (task) => !task.completed
  );

  const todayTasks = remainingTasks.filter(
    (task) => task.due_date === today
  );

  const overdueTasks = remainingTasks.filter(
    (task) => task.due_date && task.due_date < today
  );

  const allUpcomingTasks = remainingTasks.filter(
    (task) => task.due_date && task.due_date > today
  );

  const upcomingTasks = allUpcomingTasks.slice(0, 5);

  const progress = tasks.length
    ? Math.round(
        (completedTasks.length / tasks.length) * 100
      )
    : 0;

  // PRIORITY CALCULATIONS

  const highPriorityTasks = remainingTasks.filter(
    (task) => task.priority === 'red'
  );

  const mediumPriorityTasks = remainingTasks.filter(
    (task) => task.priority === 'yellow'
  );

  const lowPriorityTasks = remainingTasks.filter(
    (task) => task.priority === 'green'
  );

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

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

        {/* OVERVIEW CARDS */}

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
              Edit profile →
            </button>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">My Subjects</p>

            <div className="text-3xl font-bold mt-3">
              {subjects.length}
            </div>

            <p className="text-sm text-slate-400 mt-2">
              Subjects in your profile.
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">Total Tasks</p>

            <div className="text-3xl font-bold mt-3">
              {tasks.length}
            </div>

            <p className="text-sm text-slate-400 mt-2">
              {remainingTasks.length} remaining
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">
              Learning Progress
            </p>

            <div className="text-3xl font-bold mt-3 text-blue-600">
              {progress}%
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2 mt-4">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs text-slate-400 mt-2">
              {completedTasks.length} of {tasks.length} tasks completed
            </p>
          </div>

        </section>

        {/* SUBJECTS */}

        <section className="sf-card mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">My Subjects</h2>

            <button
              onClick={() => router.push('/dashboard/profile')}
              className="text-sm text-blue-600 font-semibold"
            >
              Edit →
            </button>
          </div>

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

        {/* AGENDA AND DEADLINES */}

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

          {/* TODAY'S AGENDA */}

          <div className="xl:col-span-2 sf-card">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  Today's Agenda
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Your tasks due today.
                </p>
              </div>

              <span className="text-2xl">📅</span>
            </div>

            {todayTasks.length > 0 ? (
              <div className="space-y-3">
                {todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-4 rounded-xl bg-blue-50"
                  >
                    <span className="text-xl">📌</span>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-blue-950">
                        {task.title}
                      </p>

                      <p className="text-sm text-blue-700">
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-blue-700">
                      Today
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">🎉</div>

                <h3 className="font-semibold">
                  Nothing due today!
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  Enjoy your free time or plan your next study session.
                </p>
              </div>
            )}

            <button
              onClick={() => router.push('/dashboard/planner')}
              className="btn-primary w-full mt-6"
            >
              Open Study Planner →
            </button>
          </div>

          {/* UPCOMING DEADLINES */}

          <div className="sf-card">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  Upcoming Deadlines
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Keep track of what needs to get done.
                </p>
              </div>

              <span className="text-2xl">🎯</span>
            </div>

            {/* OVERDUE TASKS */}

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-red-600 uppercase">
                  ⚠️ Overdue
                </p>

                <span className="text-xs font-bold bg-red-50 text-red-700 px-3 py-1 rounded-full">
                  {overdueTasks.length}
                </span>
              </div>

              {overdueTasks.length > 0 ? (
                <div className="space-y-3">
                  {overdueTasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl border border-red-100 bg-red-50/50 p-3"
                    >
                      <p className="font-semibold text-sm text-slate-900">
                        {task.title}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>

                      <p className="text-xs font-semibold text-red-600 mt-2">
                        Past due · {formatDate(task.due_date!)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-emerald-600 bg-emerald-50 rounded-lg p-3">
                  ✓ No overdue tasks. You're on track!
                </p>
              )}
            </div>

            {/* UPCOMING TASKS */}

            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-blue-600 uppercase">
                  📅 Coming Up
                </p>

                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {allUpcomingTasks.length}
                </span>
              </div>

              {upcomingTasks.length > 0 ? (
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl border border-blue-100 bg-blue-50/40 p-3"
                    >
                      <p className="font-semibold text-sm text-slate-900">
                        {task.title}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>

                      <p className="text-xs font-semibold text-blue-600 mt-2">
                        Due {formatDate(task.due_date!)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 bg-slate-50 rounded-lg p-3">
                  No future deadlines scheduled.
                </p>
              )}
            </div>

            <button
              onClick={() => router.push('/dashboard/planner')}
              className="text-blue-600 font-semibold text-sm mt-6"
            >
              View all tasks →
            </button>
          </div>

        </section>

        {/* TASK PROGRESS */}

        <section className="sf-card mb-8">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold">
                Your Task Progress
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Keep moving towards your learning goals.
              </p>
            </div>

            <span className="text-2xl">📈</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">
                Total Tasks
              </p>

              <p className="text-3xl font-bold mt-2">
                {tasks.length}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="text-sm text-emerald-700">
                Completed
              </p>

              <p className="text-3xl font-bold text-emerald-700 mt-2">
                {completedTasks.length}
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-5">
              <p className="text-sm text-amber-700">
                Remaining
              </p>

              <p className="text-3xl font-bold text-amber-700 mt-2">
                {remainingTasks.length}
              </p>
            </div>

          </div>
        </section>

        {/* PRIORITY OVERVIEW */}

        <section className="sf-card mb-8">

          <div className="mb-6">
            <h2 className="text-xl font-bold">
              Priority Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Know which tasks need your attention first.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div className="rounded-xl bg-red-50 border border-red-100 p-5">
              <p className="text-sm font-semibold text-red-700">
                🔴 High Priority
              </p>

              <p className="text-3xl font-bold text-red-700 mt-2">
                {highPriorityTasks.length}
              </p>

              <p className="text-xs text-red-600 mt-2">
                Tasks needing attention.
              </p>
            </div>

            <div className="rounded-xl bg-yellow-50 border border-yellow-100 p-5">
              <p className="text-sm font-semibold text-yellow-700">
                🟡 Medium Priority
              </p>

              <p className="text-3xl font-bold text-yellow-700 mt-2">
                {mediumPriorityTasks.length}
              </p>

              <p className="text-xs text-yellow-700 mt-2">
                Tasks to keep on track.
              </p>
            </div>

            <div className="rounded-xl bg-green-50 border border-green-100 p-5">
              <p className="text-sm font-semibold text-green-700">
                🟢 Low Priority
              </p>

              <p className="text-3xl font-bold text-green-700 mt-2">
                {lowPriorityTasks.length}
              </p>

              <p className="text-xs text-green-700 mt-2">
                Tasks with lower urgency.
              </p>
            </div>

          </div>

          <div className="mt-6">
            <h3 className="font-bold mb-3">
              Tasks to Focus On
            </h3>

            {highPriorityTasks.length > 0 ? (
              <div className="space-y-3">
                {highPriorityTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-red-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold">
                        {task.title}
                      </p>

                      <p className="text-sm text-slate-500">
                        {task.subject || task.task_type}
                        {task.due_date
                          ? ` · Due ${formatDate(task.due_date)}`
                          : ' · No due date'}
                      </p>
                    </div>

                    <span className="text-sm font-semibold text-red-600">
                      High Priority
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No high-priority tasks right now. Great job staying organized!
              </p>
            )}
          </div>

          <button
            onClick={() => router.push('/dashboard/planner')}
            className="text-blue-600 font-semibold text-sm mt-5"
          >
            Manage priorities →
          </button>

        </section>

        {/* LEARNING TOOLS */}

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold">
              Your Learning Tools
            </h2>

            <p className="text-slate-500 mt-1">
              Everything you need to make learning easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {quickTools.map((tool) => (
              <div className="sf-card" key={tool.title}>
                <div className="text-3xl mb-4">
                  {tool.icon}
                </div>

                <h3 className="font-bold text-lg">
                  {tool.title}
                </h3>

                <p className="text-sm mt-2 text-slate-500">
                  {tool.description}
                </p>

                <p className="text-xs text-blue-600 font-semibold mt-5">
                  Coming soon
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* DATABASE ERROR */}

        {taskError && (
          <p role="alert" className="text-sm text-red-500 mt-6">
            {taskError}
          </p>
        )}

        {/* FOOTER */}

        <footer className="text-center text-sm text-slate-400 mt-12">
          Study Forge AI · Your potential, forged through learning.
        </footer>

      </div>
    </main>
  );
}
