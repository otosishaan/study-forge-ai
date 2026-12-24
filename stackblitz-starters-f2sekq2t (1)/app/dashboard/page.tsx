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
  },
  {
    icon: '📚',
    title: 'Study Guides',
    description: 'Create organized study materials.',
  },
  {
    icon: '📝',
    title: 'My Notes',
    description: 'Keep your learning notes together.',
  },
  {
    icon: '📊',
    title: 'Slides',
    description: 'Turn learning materials into presentations.',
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

function SectionTitle({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 mb-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        <p
          className="text-sm mt-1"
          style={{ color: 'var(--muted)' }}
        >
          {description}
        </p>
      </div>
      <span className="text-2xl">{icon}</span>
    </div>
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
        <div className="text-center">
          <div className="text-3xl mb-3">📚</div>
          <p style={{ color: 'var(--muted)' }}>
            Loading your dashboard...
          </p>
        </div>
      </main>
    );
  }

  const today = getLocalDate();

  const completedTasks = tasks.filter(task => task.completed);
  const remainingTasks = tasks.filter(task => !task.completed);

  const todayTasks = remainingTasks.filter(
    task => task.due_date === today
  );

  const overdueTasks = remainingTasks.filter(
    task => task.due_date && task.due_date < today
  );

  const allUpcomingTasks = remainingTasks.filter(
    task => task.due_date && task.due_date > today
  );

  const upcomingTasks = allUpcomingTasks.slice(0, 5);

  const progress = tasks.length
    ? Math.round((completedTasks.length / tasks.length) * 100)
    : 0;

  const highPriorityTasks = remainingTasks.filter(
    task => task.priority === 'red'
  );

  const mediumPriorityTasks = remainingTasks.filter(
    task => task.priority === 'yellow'
  );

  const lowPriorityTasks = remainingTasks.filter(
    task => task.priority === 'green'
  );

  const overviewCards = [
    {
      label: 'My Grade',
      value: grade ? `Grade ${grade}` : 'Not set',
      description: 'Your current school grade.',
      icon: '🎓',
      action: () => router.push('/dashboard/profile'),
      actionLabel: 'Edit profile →',
    },
    {
      label: 'My Subjects',
      value: subjects.length,
      description: 'Subjects in your profile.',
      icon: '📖',
    },
    {
      label: 'Total Tasks',
      value: tasks.length,
      description: `${remainingTasks.length} tasks remaining.`,
      icon: '📋',
    },
  ];

  return (
    <main
      className="min-h-screen p-5 sm:p-7 lg:p-10"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* WELCOME HEADER */}

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-9">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-4"
              style={{
                backgroundColor: 'var(--muted-background)',
                color: 'var(--primary)',
              }}
            >
              <span className="text-xs">✦</span>
              <span className="text-xs font-bold tracking-wider">
                YOUR LEARNING WORKSPACE
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Welcome back, {userName}! 👋
            </h1>

            <p className="mt-2 text-sm sm:text-base"
              style={{ color: 'var(--muted)' }}
            >
              Ready to make progress with your learning today?
            </p>
          </div>

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="btn-secondary self-start sm:self-center"
          >
            {signingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </header>

        {/* OVERVIEW */}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

          {overviewCards.map(card => (
            <div
              key={card.label}
              className="sf-card transition-all duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium"
                  style={{ color: 'var(--muted)' }}
                >
                  {card.label}
                </p>
                <span className="text-2xl">{card.icon}</span>
              </div>

              <p className="text-3xl font-extrabold mt-4">
                {card.value}
              </p>

              <p className="text-sm mt-2"
                style={{ color: 'var(--muted)' }}
              >
                {card.description}
              </p>

              {card.action && (
                <button
                  onClick={card.action}
                  className="text-sm font-semibold mt-4"
                  style={{ color: 'var(--primary)' }}
                >
                  {card.actionLabel}
                </button>
              )}
            </div>
          ))}

          <div className="sf-card transition-all duration-200 hover:-translate-y-1">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium"
                style={{ color: 'var(--muted)' }}
              >
                Learning Progress
              </p>
              <span className="text-2xl">📈</span>
            </div>

            <p className="text-3xl font-extrabold mt-4"
              style={{ color: 'var(--primary)' }}
            >
              {progress}%
            </p>

            <div
              className="w-full h-2.5 rounded-full mt-4 overflow-hidden"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  backgroundColor: 'var(--primary)',
                }}
              />
            </div>

            <p className="text-xs mt-2"
              style={{ color: 'var(--muted)' }}
            >
              {completedTasks.length} of {tasks.length} tasks completed
            </p>
          </div>
        </section>

        {/* SUBJECTS */}

        <section className="sf-card mb-8">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl font-bold">My Subjects</h2>
              <p className="text-sm mt-1"
                style={{ color: 'var(--muted)' }}
              >
                Your learning subjects in one place.
              </p>
            </div>

            <button
              onClick={() => router.push('/dashboard/profile')}
              className="text-sm font-semibold whitespace-nowrap"
              style={{ color: 'var(--primary)' }}
            >
              Edit →
            </button>
          </div>

          {subjects.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {subjects.map(subject => (
                <span
                  key={subject}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold border"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--primary)',
                    borderColor: 'var(--border)',
                  }}
                >
                  📘 {subject}
                </span>
              ))}
            </div>
          ) : (
            <div
              className="rounded-xl p-5 text-center"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="text-sm mb-3"
                style={{ color: 'var(--muted)' }}
              >
                You haven't added any subjects yet.
              </p>

              <button
                onClick={() => router.push('/dashboard/profile')}
                className="text-sm font-semibold"
                style={{ color: 'var(--primary)' }}
              >
                Add your subjects →
              </button>
            </div>
          )}
        </section>

        {/* AGENDA AND DEADLINES */}

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-8">

          {/* TODAY */}

          <div className="xl:col-span-2 sf-card">
            <SectionTitle
              title="Today's Agenda"
              description="Stay on top of the tasks you need to complete today."
              icon="📅"
            />

            {todayTasks.length > 0 ? (
              <div className="space-y-3">
                {todayTasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-4 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--muted-background)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <span className="text-xl">📌</span>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">
                        {task.title}
                      </p>
                      <p className="text-sm mt-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>
                    </div>

                    <span
                      className="text-xs font-bold rounded-full px-3 py-1"
                      style={{
                        backgroundColor: 'var(--card)',
                        color: 'var(--primary)',
                      }}
                    >
                      Today
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="rounded-xl p-8 text-center"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="font-bold">Nothing due today!</h3>
                <p className="text-sm mt-2"
                  style={{ color: 'var(--muted)' }}
                >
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

          {/* DEADLINES */}

          <div className="sf-card">
            <SectionTitle
              title="Upcoming Deadlines"
              description="Keep track of what needs to get done."
              icon="🎯"
            />

            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--danger)' }}
                >
                  ⚠️ Overdue
                </p>

                <span className="text-xs font-bold rounded-full px-3 py-1"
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
                  {overdueTasks.slice(0, 3).map(task => (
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
                      <p className="text-xs mt-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>
                      <p className="text-xs font-semibold mt-2"
                        style={{ color: 'var(--danger)' }}
                      >
                        Past due · {formatDate(task.due_date!)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--muted-background)',
                    color: 'var(--success)',
                  }}
                >
                  ✓ No overdue tasks. You're on track!
                </p>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--primary)' }}
                >
                  📅 Coming Up
                </p>

                <span className="text-xs font-bold rounded-full px-3 py-1"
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
                  {upcomingTasks.map(task => (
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
                      <p className="text-xs mt-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                      </p>
                      <p className="text-xs font-semibold mt-2"
                        style={{ color: 'var(--primary)' }}
                      >
                        Due {formatDate(task.due_date!)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm rounded-xl p-3"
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
              className="text-sm font-semibold mt-6"
              style={{ color: 'var(--primary)' }}
            >
              View all tasks →
            </button>
          </div>
        </section>

        {/* TASK PROGRESS */}

        <section className="sf-card mb-8">
          <SectionTitle
            title="Your Task Progress"
            description="Keep moving towards your learning goals."
            icon="📈"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: 'Total Tasks',
                value: tasks.length,
                icon: '📋',
                color: 'var(--foreground)',
              },
              {
                label: 'Completed',
                value: completedTasks.length,
                icon: '✓',
                color: 'var(--success)',
              },
              {
                label: 'Remaining',
                value: remainingTasks.length,
                icon: '⏳',
                color: 'var(--danger)',
              },
            ].map(item => (
              <div
                key={item.label}
                className="rounded-xl p-5 border"
                style={{
                  backgroundColor: 'var(--muted-background)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium"
                    style={{ color: 'var(--muted)' }}
                  >
                    {item.label}
                  </p>
                  <span>{item.icon}</span>
                </div>

                <p className="text-3xl font-extrabold mt-3"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PRIORITY OVERVIEW */}

        <section className="sf-card mb-8">
          <SectionTitle
            title="Priority Overview"
            description="Know which tasks need your attention first."
            icon="🎯"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: 'High Priority',
                value: highPriorityTasks.length,
                description: 'Tasks needing attention.',
                color: 'var(--danger)',
                icon: '🔴',
              },
              {
                label: 'Medium Priority',
                value: mediumPriorityTasks.length,
                description: 'Tasks to keep on track.',
                color: '#D69E22',
                icon: '🟡',
              },
              {
                label: 'Low Priority',
                value: lowPriorityTasks.length,
                description: 'Tasks with lower urgency.',
                color: 'var(--success)',
                icon: '🟢',
              },
            ].map(item => (
              <div
                key={item.label}
                className="rounded-xl border p-5"
                style={{
                  backgroundColor: 'var(--muted-background)',
                  borderColor: 'var(--border)',
                }}
              >
                <p className="text-sm font-semibold"
                  style={{ color: item.color }}
                >
                  {item.icon} {item.label}
                </p>

                <p className="text-3xl font-extrabold mt-3"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>

                <p className="text-xs mt-2"
                  style={{ color: 'var(--muted)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <h3 className="font-bold mb-4">Tasks to Focus On</h3>

            {highPriorityTasks.length > 0 ? (
              <div className="space-y-3">
                {highPriorityTasks.map(task => (
                  <div
                    key={task.id}
                    className="rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div>
                      <p className="font-semibold">{task.title}</p>
                      <p className="text-sm mt-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {task.subject || task.task_type}
                        {task.due_date
                          ? ` · Due ${formatDate(task.due_date)}`
                          : ' · No due date'}
                      </p>
                    </div>

                    <span className="text-sm font-semibold"
                      style={{ color: 'var(--danger)' }}
                    >
                      High Priority
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm"
                style={{ color: 'var(--muted)' }}
              >
                No high-priority tasks right now. Great job staying organized!
              </p>
            )}
          </div>

          <button
            onClick={() => router.push('/dashboard/planner')}
            className="text-sm font-semibold mt-5"
            style={{ color: 'var(--primary)' }}
          >
            Manage priorities →
          </button>
        </section>

        {/* LEARNING TOOLS */}

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Your Learning Tools
            </h2>
            <p className="text-sm mt-2"
              style={{ color: 'var(--muted)' }}
            >
              Everything you need to make learning easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {quickTools.map(tool => (
              <div
                key={tool.title}
                className="sf-card transition-all duration-200 hover:-translate-y-1"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                  style={{ backgroundColor: 'var(--muted-background)' }}
                >
                  {tool.icon}
                </div>

                <h3 className="font-bold text-lg">{tool.title}</h3>

                <p className="text-sm mt-2"
                  style={{ color: 'var(--muted)' }}
                >
                  {tool.description}
                </p>

                <p className="text-xs font-bold mt-5"
                  style={{ color: 'var(--primary)' }}
                >
                  Coming soon
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* DATABASE ERROR */}

        {taskError && (
          <p role="alert" className="text-sm mt-6"
            style={{ color: 'var(--danger)' }}
          >
            {taskError}
          </p>
        )}

        {/* FOOTER */}

        <footer
          className="text-center text-sm mt-12 pt-6 border-t"
          style={{
            color: 'var(--muted)',
            borderColor: 'var(--border)',
          }}
        >
          Study Forge AI · Your potential, forged through learning.
        </footer>
      </div>
    </main>
  );
}