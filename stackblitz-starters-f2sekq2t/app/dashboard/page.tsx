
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
      <main
        className="min-h-screen flex items-center justify-center"
        style={{
          backgroundColor: 'var(--background)',
          color: 'var(--foreground)',
        }}
      >
        <p style={{ color: 'var(--muted)' }}>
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
    <main
      className="min-h-screen p-6 md:p-10"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-2">
              YOUR LEARNING SPACE
            </p>

            <h1
              className="text-3xl md:text-4xl font-bold"
              style={{ color: 'var(--foreground)' }}
            >
              Hey, {userName}! 👋
            </h1>

            <p className="mt-2" style={{ color: 'var(--muted)' }}>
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
            <p className="text-sm" style={{ color: 'var(--muted)' }}>My Grade</p>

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
            <p className="text-sm" style={{ color: 'var(--muted)' }}>My Subjects</p>

            <div className="text-3xl font-bold mt-3">
              {subjects.length}
            </div>

            <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
              Subjects in your profile.
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Total Tasks</p>

            <div className="text-3xl font-bold mt-3">
              {tasks.length}
            </div>

            <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
              {remainingTasks.length} remaining
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Learning Progress
            </p>

            <div className="text-3xl font-bold mt-3 text-blue-600">
              {progress}%
            </div>

            <div
              className="w-full rounded-full h-2 mt-4"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs mt-2" style={{ color: 'var(--muted)' }}>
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
                  className="rounded-full px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--primary)',
                  }}
                >
                  {subject}
                </span>
              ))}
            </div>
          ) : (
            <div>
              <p className="text-sm mb-3" style={{ color: 'var(--muted)' }}>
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

                <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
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
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{
                      backgroundColor: 'var(--muted-background)',
                    }}
                  >
                    <span className="text-xl">📌</span>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">
                        {task.title}
                      </p>

                      <p className="text-sm" style={{ color: 'var(--muted)' }}>
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-blue-600">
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

                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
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

                <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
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

                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--danger)',
                  }}
                >
                  {overdueTasks.length}
                </span>
              </div>

              {overdueTasks.length > 0 ? (
                <div className="space-y-3">
                  {overdueTasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl border p-3"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--muted-background)',
                      }}
                    >
                      <p className="font-semibold text-sm">
                        {task.title}
                      </p>

                      <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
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
                <p
                  className="text-sm rounded-lg p-3"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--success)',
                  }}
                >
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

                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--primary)',
                  }}
                >
                  {allUpcomingTasks.length}
                </span>
              </div>

              {upcomingTasks.length > 0 ? (
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl border p-3"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--muted-background)',
                      }}
                    >
                      <p className="font-semibold text-sm">
                        {task.title}
                      </p>

                      <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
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
                <p
                  className="text-sm rounded-lg p-3"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--muted)',
                  }}
                >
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

              <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
                Keep moving towards your learning goals.
              </p>
            </div>

            <span className="text-2xl">📈</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Total Tasks
              </p>

              <p className="text-3xl font-bold mt-2">
                {tasks.length}
              </p>
            </div>

            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="text-sm" style={{ color: 'var(--success)' }}>
                Completed
              </p>

              <p className="text-3xl font-bold mt-2" style={{ color: 'var(--success)' }}>
                {completedTasks.length}
              </p>
            </div>

            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="text-sm" style={{ color: 'var(--danger)' }}>
                Remaining
              </p>

              <p className="text-3xl font-bold mt-2" style={{ color: 'var(--danger)' }}>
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

            <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
              Know which tasks need your attention first.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div
              className="rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--muted-background)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm font-semibold text-red-600">
                🔴 High Priority
              </p>

              <p className="text-3xl font-bold text-red-600 mt-2">
                {highPriorityTasks.length}
              </p>

              <p className="text-xs text-red-600 mt-2">
                Tasks needing attention.
              </p>
            </div>

            <div
              className="rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--muted-background)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm font-semibold text-yellow-600">
                🟡 Medium Priority
              </p>

              <p className="text-3xl font-bold text-yellow-600 mt-2">
                {mediumPriorityTasks.length}
              </p>

              <p className="text-xs text-yellow-600 mt-2">
                Tasks to keep on track.
              </p>
            </div>

            <div
              className="rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--muted-background)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm font-semibold text-green-600">
                🟢 Low Priority
              </p>

              <p className="text-3xl font-bold text-green-600 mt-2">
                {lowPriorityTasks.length}
              </p>

              <p className="text-xs text-green-600 mt-2">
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
                    className="rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div>
                      <p className="font-semibold">
                        {task.title}
                      </p>

                      <p className="text-sm" style={{ color: 'var(--muted)' }}>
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
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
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

            <p className="mt-1" style={{ color: 'var(--muted)' }}>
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

                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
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

        <footer
          className="text-center text-sm mt-12"
          style={{ color: 'var(--muted)' }}
        >
          Study Forge AI · Your potential, forged through learning.
        </footer>

      </div>
    </main>
  );
}
