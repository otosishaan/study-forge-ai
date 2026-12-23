
'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Note = {
  id: string;
  title: string;
  subject: string;
  content: string;
  updatedAt: string;
};

const subjects = [
  'General',
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'History',
  'Other',
];

const LEGACY_STORAGE_KEY = 'study-forge-notes';

function mapDatabaseNote(row: any): Note {
  return {
    id: row.id,
    title: row.title,
    subject: row.subject,
    content: row.content,
    updatedAt: row.updated_at,
  };
}

function isValidUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('General');
  const [content, setContent] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadNotes = useCallback(async () => {
    setLoaded(false);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      const user = userData.user;

      if (!user) {
        setMessage('Please sign in to access your saved notes.');
        setNotes([]);
        setLoaded(true);
        return;
      }

      const legacyText = localStorage.getItem(LEGACY_STORAGE_KEY);

      if (legacyText) {
        try {
          const parsed = JSON.parse(legacyText);

          if (Array.isArray(parsed)) {
            const legacyNotes = parsed.filter(
              (note: any) =>
                note &&
                typeof note.title === 'string' &&
                typeof note.subject === 'string' &&
                typeof note.content === 'string'
            );

            if (legacyNotes.length > 0) {
              const { data: existingRows, error: existingError } =
                await supabase
                  .from('notes')
                  .select('id')
                  .eq('user_id', user.id);

              if (existingError) throw existingError;

              const existingIds = new Set(
                (existingRows || []).map((row: any) => row.id)
              );

              const usedIds = new Set<string>();

              const notesToImport = legacyNotes
                .map((note: any) => {
                  let id =
                    typeof note.id === 'string' && isValidUuid(note.id)
                      ? note.id
                      : crypto.randomUUID();

                  if (usedIds.has(id)) id = crypto.randomUUID();
                  usedIds.add(id);

                  const updatedAt =
                    typeof note.updatedAt === 'string' &&
                    !Number.isNaN(Date.parse(note.updatedAt))
                      ? new Date(note.updatedAt).toISOString()
                      : new Date().toISOString();

                  return {
                    id,
                    user_id: user.id,
                    title: note.title.trim() || 'Untitled Note',
                    subject: subjects.includes(note.subject)
                      ? note.subject
                      : 'General',
                    content: note.content,
                    created_at: updatedAt,
                    updated_at: updatedAt,
                  };
                })
                .filter((note: any) => !existingIds.has(note.id));

              if (notesToImport.length > 0) {
                const { error: importError } = await supabase
                  .from('notes')
                  .insert(notesToImport);

                if (importError) throw importError;
              }
            }
          }

          localStorage.removeItem(LEGACY_STORAGE_KEY);
          setMessage('Your previous notes have been transferred to your account.');
        } catch (migrationError) {
          console.error('Notes migration error:', migrationError);
          setMessage(
            'Your older browser notes could not be transferred yet. They have been kept in this browser.'
          );
        }
      }

      const { data, error } = await supabase
        .from('notes')
        .select('id, title, subject, content, updated_at')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      const loadedNotes = (data || []).map(mapDatabaseNote);
      setNotes(loadedNotes);

      if (loadedNotes.length > 0) {
        const firstNote = loadedNotes[0];
        setSelectedId(firstNote.id);
        setTitle(firstNote.title);
        setSubject(firstNote.subject);
        setContent(firstNote.content);
      } else {
        setSelectedId(null);
        setTitle('');
        setSubject('General');
        setContent('');
      }
    } catch (error) {
      console.error('Error loading notes:', error);
      setMessage('Could not load your notes. Please refresh and try again.');
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === 'All' || note.subject === filter;

      return matchesSearch && matchesFilter;
    });
  }, [notes, search, filter]);

  async function createNote() {
    setSaving(true);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      if (!userData.user) {
        setMessage('Please sign in before creating a note.');
        return;
      }

      const { data, error } = await supabase
        .from('notes')
        .insert({
          user_id: userData.user.id,
          title: 'Untitled Note',
          subject: 'General',
          content: '',
        })
        .select('id, title, subject, content, updated_at')
        .single();

      if (error) throw error;

      const newNote = mapDatabaseNote(data);

      setNotes((previous) => [newNote, ...previous]);
      setSelectedId(newNote.id);
      setTitle(newNote.title);
      setSubject(newNote.subject);
      setContent(newNote.content);
      setMessage('New note created and saved.');
    } catch (error) {
      console.error('Error creating note:', error);
      setMessage('Could not create your note. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function openNote(note: Note) {
    setSelectedId(note.id);
    setTitle(note.title);
    setSubject(note.subject);
    setContent(note.content);
    setMessage('');
  }

  async function saveNote() {
    if (!selectedId) {
      setMessage('Create a note before saving.');
      return;
    }

    setSaving(true);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      if (!userData.user) {
        setMessage('Please sign in before saving your note.');
        return;
      }

      const updatedAt = new Date().toISOString();

      const { error } = await supabase
        .from('notes')
        .update({
          title: title.trim() || 'Untitled Note',
          subject,
          content,
          updated_at: updatedAt,
        })
        .eq('id', selectedId)
        .eq('user_id', userData.user.id);

      if (error) throw error;

      setNotes((previous) =>
        previous
          .map((note) =>
            note.id === selectedId
              ? {
                  ...note,
                  title: title.trim() || 'Untitled Note',
                  subject,
                  content,
                  updatedAt,
                }
              : note
          )
          .sort(
            (a, b) =>
              new Date(b.updatedAt).getTime() -
              new Date(a.updatedAt).getTime()
          )
      );

      setMessage('Your note has been saved successfully.');
    } catch (error) {
      console.error('Error saving note:', error);
      setMessage('Could not save your note. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteNote() {
    if (!selectedId) return;

    const confirmed = window.confirm(
      'Are you sure you want to delete this note? This cannot be undone.'
    );

    if (!confirmed) return;

    setSaving(true);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      if (!userData.user) {
        setMessage('Please sign in before deleting a note.');
        return;
      }

      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', selectedId)
        .eq('user_id', userData.user.id);

      if (error) throw error;

      const remainingNotes = notes.filter(
        (note) => note.id !== selectedId
      );

      setNotes(remainingNotes);

      if (remainingNotes.length > 0) {
        openNote(remainingNotes[0]);
      } else {
        setSelectedId(null);
        setTitle('');
        setSubject('General');
        setContent('');
      }

      setMessage('Note deleted successfully.');
    } catch (error) {
      console.error('Error deleting note:', error);
      setMessage('Could not delete your note. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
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
            Exit My Notes →
          </Link>
        </div>

        <header className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
            Study Forge AI · Personal Workspace
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Notes <span aria-hidden="true">📝</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Keep your school notes organized, easy to find, and saved to your account.
          </p>
        </header>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="sf-card rounded-2xl p-4">
            <p className="text-sm text-[var(--muted)]">Total notes</p>
            <p className="mt-1 text-2xl font-bold">{notes.length}</p>
          </div>
          <div className="sf-card rounded-2xl p-4">
            <p className="text-sm text-[var(--muted)]">Subjects</p>
            <p className="mt-1 text-2xl font-bold">
              {new Set(notes.map((note) => note.subject)).size}
            </p>
          </div>
          <div className="sf-card rounded-2xl p-4">
            <p className="text-sm text-[var(--muted)]">Current note</p>
            <p className="mt-1 truncate text-lg font-bold">
              {notes.find((note) => note.id === selectedId)?.title || 'None selected'}
            </p>
          </div>
        </div>

        {message && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--muted-bg)] px-4 py-3 text-sm"
          >
            {message}
          </div>
        )}

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]">
              ⌕
            </span>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your notes..."
              className="sf-input w-full rounded-xl py-3 pl-11 pr-4"
            />
          </div>

          <button
            onClick={createNote}
            disabled={!loaded || saving}
            className="btn-primary rounded-xl px-6 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Create New Note
          </button>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="sf-card rounded-2xl p-4">
            <div className="mb-5">
              <label className="sf-label mb-2 block" htmlFor="note-filter">
                Filter by subject
              </label>
              <select
                id="note-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="sf-input w-full rounded-xl px-3 py-3"
              >
                <option value="All">All Subjects</option>
                {subjects.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">Your Notes</h2>
              <span className="rounded-full bg-[var(--muted-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)]">
                {notes.length} total
              </span>
            </div>

            {!loaded ? (
              <p className="py-8 text-center text-sm text-[var(--muted)]">
                Loading your notes...
              </p>
            ) : filteredNotes.length === 0 ? (
              <div className="rounded-xl bg-[var(--muted-bg)] px-4 py-8 text-center">
                <p className="mb-2 text-2xl" aria-hidden="true">📚</p>
                <p className="text-sm font-semibold">
                  {notes.length === 0
                    ? 'No notes yet'
                    : 'No matching notes'}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {notes.length === 0
                    ? 'Create your first note to get started.'
                    : 'Try another search or subject filter.'}
                </p>
              </div>
            ) : (
              <div className="max-h-[650px] space-y-2 overflow-y-auto pr-1">
                {filteredNotes.map((note) => (
                  <button
                    key={note.id}
                    onClick={() => openNote(note)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      selectedId === note.id
                        ? 'border-[var(--primary)] bg-[var(--muted-bg)] shadow-sm'
                        : 'border-[var(--border)] hover:bg-[var(--muted-bg)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="min-w-0 truncate font-semibold">
                        {note.title || 'Untitled Note'}
                      </p>
                      {selectedId === note.id && (
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium text-[var(--primary)]">
                      {note.subject}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">
                      {note.content || 'No content yet...'}
                    </p>
                    <p className="mt-3 text-xs text-[var(--muted)]">
                      Updated {new Date(note.updatedAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </aside>

          <section className="sf-card min-w-0 rounded-2xl p-5 sm:p-7">
            {selectedId ? (
              <>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                      Writing workspace
                    </p>
                    <h2 className="mt-1 text-xl font-bold">Note Editor</h2>
                  </div>
                  <span className="rounded-full bg-[var(--muted-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)]">
                    ☁ Saved to your account
                  </span>
                </div>

                <div className="mb-5">
                  <label className="sf-label mb-2 block" htmlFor="note-title">
                    Note Title
                  </label>
                  <input
                    id="note-title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Give your note a title..."
                    className="sf-input w-full rounded-xl px-4 py-3"
                  />
                </div>

                <div className="mb-5">
                  <label className="sf-label mb-2 block" htmlFor="note-subject">
                    Subject
                  </label>
                  <select
                    id="note-subject"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className="sf-input w-full rounded-xl px-4 py-3"
                  >
                    {subjects.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label className="sf-label" htmlFor="note-content">
                      Your Notes
                    </label>
                    <span className="text-xs text-[var(--muted)]">
                      {content.length.toLocaleString()} characters
                    </span>
                  </div>
                  <textarea
                    id="note-content"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    placeholder="Start writing your notes here..."
                    rows={18}
                    className="sf-input w-full resize-y rounded-xl px-4 py-4 leading-7"
                  />
                </div>

                <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
                  <button
                    onClick={saveNote}
                    disabled={saving}
                    className="btn-primary rounded-xl px-6 py-3 font-semibold disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : '✓ Save Note'}
                  </button>

                  <button
                    onClick={deleteNote}
                    disabled={saving}
                    className="rounded-xl border border-red-300 px-6 py-3 font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/30"
                  >
                    Delete Note
                  </button>
                </div>
              </>
            ) : (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--muted-bg)] text-4xl">
                  📝
                </div>
                <h2 className="text-xl font-bold">Your notes start here</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
                  Create a note to organize your lessons, homework, ideas, and study materials.
                </p>
                <button
                  onClick={createNote}
                  disabled={!loaded || saving}
                  className="btn-primary mt-6 rounded-xl px-6 py-3 font-semibold disabled:opacity-50"
                >
                  + Create Your First Note
                </button>
              </div>
            )}
          </section>
        </div>

        <p className="mt-7 text-center text-xs text-[var(--muted)]">
          Your notes are stored securely in your Study Forge AI account.
        </p>
      </div>
    </main>
  );
}
