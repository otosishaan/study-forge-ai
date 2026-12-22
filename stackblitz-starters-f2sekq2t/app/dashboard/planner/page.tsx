'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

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

const priorityOptions = [
  { value: 'green', label: 'Low Priority', color: 'bg-green-100 text-green-800 border-green-200' },
  { value: 'yellow', label: 'Medium Priority', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { value: 'red', label: 'High Priority', color: 'bg-red-100 text-red-800 border-red-200' },
];

export default function StudyPlanner() {
  const router = useRouter();

  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [title, setTitle] = useState('');
  const [taskType, setTaskType] = useState('Assignment');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<'green' | 'yellow' | 'red'>('yellow');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadTasks() {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        router.replace('/login');
        return;
      }

      const { data, error } = await supabase
        .from('study_tasks')
        .select('*')
        .order('due_date', { ascending: true, nullsFirst: false });

      if (error) {
        setMessage('Unable to load your tasks. Please refresh the page.');
      } else {
        setTasks((data || []) as StudyTask[]);
      }

      setLoading(false);
    }

    loadTasks();
  }, [router]);

  async function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setMessage('Please enter a task title.');
      return;
    }

    setSaving(true);
    setMessage('');

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      router.replace('/login');
      return;
    }

    const { data, error } = await supabase
      .from('study_tasks')
      .insert({
        user_id: userData.user.id,
        title: title.trim(),
        task_type: taskType,
        subject: subject || null,
        due_date: dueDate || null,
        notes: notes.trim() || null,
        priority,
      })
      .select()
      .single();

    setSaving(false);

    if (error) {
      setMessage('Unable to add your task. Please try again.');
      return;
    }

    setTasks((current) =>
      [...current, data as StudyTask].sort((a, b) => {
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return a.due_date.localeCompare(b.due_date);
      })
    );

    setTitle('');
    setTaskType('Assignment');
    setSubject('');
    setDueDate('');
    setNotes('');
    setPriority('yellow');
    setMessage('Task added successfully!');
  }

  async function toggleTask(task: StudyTask) {
    const { error } = await supabase
      .from('study_tasks')
      .update({ completed: !task.completed })
      .eq('id', task.id);

    if (error) {
      setMessage('Unable to update this task.');
      return;
    }

    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  async function deleteTask(id: string) {
    const { error } = await supabase
      .from('study_tasks')
      .delete()
      .eq('id', id);

    if (error) {
      setMessage('Unable to delete this task.');
      return;
    }

    setTasks((current) => current.filter((task) => task.id !== id));
    setMessage('Task deleted.');
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  if (loading) {
    return (
      <main className="p-10">
        <p className="text-slate-500">Loading your study planner...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => router.push('/dashboard')}
          className="text-blue-600 font-semibold mb-8"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            STAY ORGANIZED
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Study Planner
          </h1>
          <p className="text-slate-500 mt-2">
            Keep track of assignments, tests, and your learning goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="sf-card">
            <p className="text-sm text-slate-500">Total Tasks</p>
            <p className="text-3xl font-bold mt-2">{tasks.length}</p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">
              {completedCount}
            </p>
          </div>

          <div className="sf-card">
            <p className="text-sm text-slate-500">Remaining</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {tasks.length - completedCount}
            </p>
          </div>
        </div>

        <section className="sf-card mb-8">
          <h2 className="text-xl font-bold mb-5">Add a New Task</h2>

          <form onSubmit={addTask} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Task Name
              </label>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Complete science assignment"
                className="sf-input"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Task Type
                </label>
                <select
                  value={taskType}
                  onChange={(event) => setTaskType(event.target.value)}
                  className="sf-input"
                >
                  <option>Assignment</option>
                  <option>Test</option>
                  <option>Quiz</option>
                  <option>Project</option>
                  <option>Study Session</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="e.g. Mathematics"
                  className="sf-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                className="sf-input"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Priority Level
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {priorityOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setPriority(option.value as 'green' | 'yellow' | 'red')
                    }
                    className={`rounded-xl border-2 p-3 text-sm font-semibold transition ${
                      priority === option.value
                        ? `${option.color} border-current ring-2 ring-offset-2 ring-slate-300`
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {option.label}
                    {priority === option.value ? ' ✓' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Add any extra details..."
                className="sf-input min-h-24"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-primary w-full"
            >
              {saving ? 'Adding Task...' : '+ Add Task'}
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Your Tasks</h2>

          {tasks.length === 0 ? (
            <div className="sf-card text-center py-12">
              <p className="text-4xl mb-3">📚</p>
              <h3 className="font-bold text-lg">No tasks yet</h3>
              <p className="text-slate-500 mt-2">
                Add your first assignment, test, or study session above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => {
                const taskPriority =
                  priorityOptions.find(
                    (option) => option.value === task.priority
                  ) || priorityOptions[1];

                return (
                  <div
                    key={task.id}
                    className="sf-card flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task)}
                      className="h-5 w-5 accent-blue-600"
                      aria-label={`Mark ${task.title} as completed`}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`font-bold ${
                            task.completed
                              ? 'line-through text-slate-400'
                              : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </h3>

                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold ${taskPriority.color}`}
                        >
                          {taskPriority.label}
                        </span>
                      </div>

                      <p className="text-sm text-slate-500 mt-2">
                        {task.task_type}
                        {task.subject ? ` · ${task.subject}` : ''}
                        {task.due_date
                          ? ` · Due ${new Date(
                              `${task.due_date}T12:00:00`
                            ).toLocaleDateString()}`
                          : ''}
                      </p>

                      {task.notes && (
                        <p className="text-sm text-slate-500 mt-2">
                          {task.notes}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-sm font-semibold text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {message && (
          <p
            role="status"
            className="text-sm text-center mt-6 text-blue-600"
          >
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
