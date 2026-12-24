
'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Resource = {
  id: string;
  name: string;
  subject: string;
  category: string;
  storagePath: string;
  sizeBytes: number;
  mimeType: string | null;
  createdAt: string;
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

const categories = [
  'Class Notes',
  'Worksheets',
  'Textbook Chapters',
  'Presentations',
  'Study Guides',
  'Other',
];

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const allowedExtensions = [
  'pdf',
  'doc',
  'docx',
  'ppt',
  'pptx',
  'txt',
  'png',
  'jpg',
  'jpeg',
];

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function getFileType(name: string) {
  return name.split('.').pop()?.toUpperCase() || 'FILE';
}

function getFileIcon(name: string) {
  const extension = name.split('.').pop()?.toLowerCase();

  if (extension === 'pdf') return '📕';
  if (['doc', 'docx'].includes(extension || '')) return '📝';
  if (['ppt', 'pptx'].includes(extension || '')) return '📊';
  if (['png', 'jpg', 'jpeg'].includes(extension || '')) return '🖼️';
  if (extension === 'txt') return '📄';

  return '📁';
}

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All Subjects');
  const [selectedSubject, setSelectedSubject] = useState('Science');
  const [category, setCategory] = useState('Class Notes');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const loadResources = useCallback(async () => {
    setLoading(true);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        setResources([]);
        setMessage('Please sign in to view your resources.');
        return;
      }

      const { data, error } = await supabase
        .from('resources')
        .select(
          'id, name, subject, category, storage_path, mime_type, size_bytes, created_at'
        )
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      const savedResources: Resource[] = (data || []).map((item) => ({
        id: item.id,
        name: item.name,
        subject: item.subject,
        category: item.category,
        storagePath: item.storage_path,
        sizeBytes: Number(item.size_bytes),
        mimeType: item.mime_type,
        createdAt: item.created_at,
      }));

      setResources(savedResources);
    } catch (error) {
      console.error('Resource loading error:', error);
      setMessage('Could not load your resources. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        resource.name.toLowerCase().includes(searchText) ||
        resource.category.toLowerCase().includes(searchText);

      const matchesSubject =
        filter === 'All Subjects' || resource.subject === filter;

      return matchesSearch && matchesSubject;
    });
  }, [resources, search, filter]);

  function handleFileSelection(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(event.target.files || []);

    setSelectedFiles(files);
    setMessage('');

    // Allow selecting the same file again later.
    event.target.value = '';
  }

  async function addResources() {
    if (selectedFiles.length === 0) {
      setMessage('Please choose at least one file.');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error('Please sign in before uploading files.');
      }

      const userId = userData.user.id;
      const uploadedResources: Resource[] = [];

      for (const file of selectedFiles) {
        const extension = file.name.split('.').pop()?.toLowerCase();

        if (!extension || !allowedExtensions.includes(extension)) {
          throw new Error(
            `${file.name} has an unsupported file type.`
          );
        }

        if (file.size === 0) {
          throw new Error(`${file.name} is empty.`);
        }

        if (file.size > MAX_FILE_SIZE) {
          throw new Error(
            `${file.name} exceeds the 20 MB file limit.`
          );
        }

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const storagePath =
          `${userId}/${crypto.randomUUID()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from('resources')
          .upload(storagePath, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: file.type || 'application/octet-stream',
          });

        if (uploadError) {
          throw new Error(
            `Could not upload ${file.name}: ${uploadError.message}`
          );
        }

        const { data: savedRecord, error: insertError } = await supabase
          .from('resources')
          .insert({
            user_id: userId,
            name: file.name,
            subject: selectedSubject,
            category,
            storage_path: storagePath,
            mime_type: file.type || null,
            size_bytes: file.size,
          })
          .select(
            'id, name, subject, category, storage_path, mime_type, size_bytes, created_at'
          )
          .single();

        if (insertError || !savedRecord) {
          // Clean up the uploaded file if its database record failed.
          await supabase.storage
            .from('resources')
            .remove([storagePath]);

          throw new Error(
            `The file uploaded, but its record could not be saved: ${
              insertError?.message || 'Unknown database error'
            }`
          );
        }

        uploadedResources.push({
          id: savedRecord.id,
          name: savedRecord.name,
          subject: savedRecord.subject,
          category: savedRecord.category,
          storagePath: savedRecord.storage_path,
          sizeBytes: Number(savedRecord.size_bytes),
          mimeType: savedRecord.mime_type,
          createdAt: savedRecord.created_at,
        });
      }

      setResources((current) => [
        ...uploadedResources,
        ...current,
      ]);

      setSelectedFiles([]);
      setMessage(
        `Successfully uploaded ${uploadedResources.length} ${
          uploadedResources.length === 1 ? 'file' : 'files'
        }!`
      );
    } catch (error) {
      console.error('Resource upload error:', error);

      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong while uploading your files.'
      );

      // Refresh the library in case some files uploaded before an error.
      await loadResources();
    } finally {
      setUploading(false);
    }
  }

  async function downloadResource(resource: Resource) {
    setDownloadingId(resource.id);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error('Please sign in to download this file.');
      }

      const { data, error } = await supabase.storage
        .from('resources')
        .createSignedUrl(resource.storagePath, 60, {
          download: resource.name,
        });

      if (error || !data?.signedUrl) {
        throw error || new Error('Could not create a download link.');
      }

      const link = document.createElement('a');
      link.href = data.signedUrl;
      link.download = resource.name;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Resource download error:', error);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not download this resource.'
      );
    } finally {
      setDownloadingId(null);
    }
  }

  async function removeResource(resource: Resource) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${resource.name}"?`
    );

    if (!confirmed) return;

    setDeletingId(resource.id);
    setMessage('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error('Please sign in to delete this resource.');
      }

      // Remove the actual file first.
      const { error: storageError } = await supabase.storage
        .from('resources')
        .remove([resource.storagePath]);

      if (storageError) {
        throw storageError;
      }

      // Then remove its database record.
      const { error: databaseError } = await supabase
        .from('resources')
        .delete()
        .eq('id', resource.id)
        .eq('user_id', userData.user.id);

      if (databaseError) {
        throw new Error(
          'The file was removed from storage, but its database record could not be deleted. Please contact support.'
        );
      }

      setResources((current) =>
        current.filter((item) => item.id !== resource.id)
      );

      setMessage('Resource deleted successfully.');
    } catch (error) {
      console.error('Resource deletion error:', error);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not delete this resource.'
      );

      await loadResources();
    } finally {
      setDeletingId(null);
    }
  }

  const subjectCount = new Set(
    resources.map((item) => item.subject)
  ).size;

  const totalStorage = resources.reduce(
    (total, item) => total + item.sizeBytes,
    0
  );

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 md:px-10 md:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Navigation */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
            style={{ color: 'var(--primary)' }}
          >
            <span>←</span>
            Back to Dashboard
          </Link>
        </div>

        {/* Page Header */}
        <section className="mb-9">
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold tracking-wider"
            style={{
              backgroundColor: 'var(--muted-background)',
              color: 'var(--primary)',
            }}
          >
            <span>✦</span>
            STUDY FORGE AI
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                My Resources <span>📂</span>
              </h1>

              <p
                className="mt-3 max-w-2xl text-sm leading-6 md:text-base"
                style={{ color: 'var(--muted)' }}
              >
                Your personal learning library. Keep your notes,
                worksheets, textbooks and school documents organized
                in one place.
              </p>
            </div>

            <div
              className="inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted)',
                backgroundColor: 'var(--card)',
              }}
            >
              <span>🔒</span>
              Your private library
            </div>
          </div>
        </section>

        {/* Overview Cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sf-card rounded-2xl p-5 transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--muted)' }}
              >
                Total Resources
              </p>
              <span
                className="rounded-xl p-2 text-xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                📁
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">
              {resources.length}
            </p>
            <p
              className="mt-1 text-xs"
              style={{ color: 'var(--muted)' }}
            >
              Saved learning materials
            </p>
          </div>

          <div className="sf-card rounded-2xl p-5 transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--muted)' }}
              >
                Subjects
              </p>
              <span
                className="rounded-xl p-2 text-xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                📚
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">
              {subjectCount}
            </p>
            <p
              className="mt-1 text-xs"
              style={{ color: 'var(--muted)' }}
            >
              Subjects represented
            </p>
          </div>

          <div className="sf-card rounded-2xl p-5 transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--muted)' }}
              >
                Selected Files
              </p>
              <span
                className="rounded-xl p-2 text-xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                ☁️
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">
              {selectedFiles.length}
            </p>
            <p
              className="mt-1 text-xs"
              style={{ color: 'var(--muted)' }}
            >
              Waiting to be uploaded
            </p>
          </div>

          <div className="sf-card rounded-2xl p-5 transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--muted)' }}
              >
                Storage Used
              </p>
              <span
                className="rounded-xl p-2 text-xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                💾
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">
              {formatSize(totalStorage)}
            </p>
            <p
              className="mt-1 text-xs"
              style={{ color: 'var(--muted)' }}
            >
              Across your saved files
            </p>
          </div>
        </section>

        {/* Upload Section */}
        <section className="sf-card mb-8 overflow-hidden rounded-2xl">
          <div
            className="border-b px-6 py-5 md:px-8"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                ☁️
              </div>
              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  Upload Learning Materials
                </h2>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--muted)' }}
                >
                  Add documents to your personal resource library.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="sf-label mb-2 block">
                  Choose Subject
                </label>
                <select
                  className="sf-input w-full"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  disabled={uploading}
                >
                  {subjects.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="sf-label mb-2 block">
                  Material Type
                </label>
                <select
                  className="sf-input w-full"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  disabled={uploading}
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <label
              className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition hover:border-blue-500"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--muted-background)',
              }}
            >
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl transition group-hover:scale-105">
                📂
              </span>

              <span className="text-base font-bold">
                Click to choose your files
              </span>

              <span
                className="mt-2 text-sm"
                style={{ color: 'var(--muted)' }}
              >
                Select one or multiple school documents.
              </span>

              <span
                className="mt-4 rounded-lg border px-3 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--primary)',
                  backgroundColor: 'var(--card)',
                }}
              >
                Browse Files
              </span>

              <span
                className="mt-4 text-xs"
                style={{ color: 'var(--muted)' }}
              >
                PDF, DOC, DOCX, PPT, PPTX, TXT, PNG, JPG · Maximum 20 MB per file
              </span>

              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
                onChange={handleFileSelection}
                disabled={uploading}
                className="hidden"
              />
            </label>

            {/* Selected Files */}
            {selectedFiles.length > 0 && (
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-bold">
                    Selected Files
                  </h3>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--muted-background)',
                      color: 'var(--muted)',
                    }}
                  >
                    {selectedFiles.length} selected
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedFiles.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-xl border p-3"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--card)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="text-xl">
                          {getFileIcon(file.name)}
                        </span>
                        <span className="break-all text-sm font-medium">
                          {file.name}
                        </span>
                      </div>
                      <span
                        className="shrink-0 text-xs"
                        style={{ color: 'var(--muted)' }}
                      >
                        {formatSize(file.size)}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addResources}
                  disabled={uploading}
                  className="btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {uploading
                    ? 'Uploading Materials...'
                    : `Upload ${selectedFiles.length} ${
                        selectedFiles.length === 1 ? 'File' : 'Files'
                      } to Library`}
                </button>
              </div>
            )}

            {/* Status Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border px-4 py-3 text-sm break-words"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--muted-background)',
                  color: 'var(--foreground)',
                }}
              >
                {message}
              </div>
            )}
          </div>
        </section>

        {/* Resource Library */}
        <section className="sf-card overflow-hidden rounded-2xl">
          <div
            className="border-b px-6 py-5 md:px-8"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-bold md:text-2xl">
                    Your Resource Library
                  </h2>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--muted-background)',
                      color: 'var(--primary)',
                    }}
                  >
                    {filteredResources.length} files
                  </span>
                </div>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--muted)' }}
                >
                  Browse, search and manage your saved materials.
                </p>
              </div>

              <button
                type="button"
                onClick={loadResources}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-70 disabled:opacity-50"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)',
                  backgroundColor: 'var(--card)',
                }}
              >
                <span>↻</span>
                {loading ? 'Refreshing...' : 'Refresh Library'}
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {/* Search and Filter */}
            <div className="mb-6 grid gap-3 md:grid-cols-2">
              <div className="relative">
                <span
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--muted)' }}
                >
                  🔎
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your resources..."
                  className="sf-input w-full pl-11"
                />
              </div>

              <select
                className="sf-input w-full"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All Subjects</option>
                {subjects.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* Loading State */}
            {loading ? (
              <div
                className="rounded-2xl px-5 py-14 text-center"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                <div className="mb-3 text-3xl">⏳</div>
                <p className="font-semibold">
                  Loading your resources...
                </p>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--muted)' }}
                >
                  Retrieving your saved learning materials.
                </p>
              </div>
            ) : filteredResources.length === 0 ? (
              <div
                className="rounded-2xl px-5 py-14 text-center"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                <div className="mb-3 text-4xl">
                  {resources.length === 0 ? '📚' : '🔎'}
                </div>
                <h3 className="text-lg font-bold">
                  {resources.length === 0
                    ? 'Your library is empty'
                    : 'No matching resources'}
                </h3>
                <p
                  className="mx-auto mt-2 max-w-md text-sm"
                  style={{ color: 'var(--muted)' }}
                >
                  {resources.length === 0
                    ? 'Upload your first school document above to start building your personal library.'
                    : 'Try changing your search or selecting a different subject filter.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="group flex flex-col gap-4 rounded-2xl border p-4 transition hover:shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--card)',
                    }}
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                        style={{
                          backgroundColor: 'var(--muted-background)',
                        }}
                      >
                        {getFileIcon(resource.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="break-all font-bold">
                          {resource.name}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-md px-2 py-1 text-xs font-semibold"
                            style={{
                              backgroundColor: 'var(--muted-background)',
                              color: 'var(--primary)',
                            }}
                          >
                            {resource.subject}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: 'var(--muted)' }}
                          >
                            {resource.category}
                          </span>
                        </div>

                        <p
                          className="mt-2 text-xs"
                          style={{ color: 'var(--muted)' }}
                        >
                          {getFileType(resource.name)} · {formatSize(resource.sizeBytes)} · Added{' '}
                          {new Date(resource.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 border-t pt-3 sm:border-0 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => downloadResource(resource)}
                        disabled={
                          downloadingId === resource.id ||
                          deletingId === resource.id
                        }
                        className="flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-70 disabled:opacity-50 sm:flex-none"
                        style={{
                          backgroundColor: 'var(--muted-background)',
                          color: 'var(--primary)',
                        }}
                      >
                        {downloadingId === resource.id
                          ? 'Preparing...'
                          : '↓ Download'}
                      </button>

                      <button
                        type="button"
                        onClick={() => removeResource(resource)}
                        disabled={
                          deletingId === resource.id ||
                          downloadingId === resource.id
                        }
                        className="flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-70 disabled:opacity-50 sm:flex-none"
                        style={{
                          backgroundColor: 'var(--muted-background)',
                          color: 'var(--danger)',
                        }}
                      >
                        {deletingId === resource.id
                          ? 'Deleting...'
                          : 'Remove'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* AI Connections */}
        <section className="sf-card mt-8 overflow-hidden rounded-2xl">
          <div
            className="border-b px-6 py-5 md:px-8"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                style={{ backgroundColor: 'var(--muted-background)' }}
              >
                ✨
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  AI Learning Connections
                </h2>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--muted)' }}
                >
                  Planned ways to use your learning materials.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 p-6 sm:grid-cols-2 md:p-8">
            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="font-bold">📚 Study Guides</p>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--muted)' }}
              >
                Planned: create detailed study guides from uploaded
                learning materials.
              </p>
            </div>

            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="font-bold">🧠 AI Tutor</p>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--muted)' }}
              >
                Planned: ask questions and receive explanations using
                your class materials.
              </p>
            </div>

            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="font-bold">🎯 Practice Quizzes</p>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--muted)' }}
              >
                Planned: generate practice questions based on your
                uploaded resources.
              </p>
            </div>

            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--muted-background)' }}
            >
              <p className="font-bold">📊 Slides</p>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--muted)' }}
              >
                Planned: build presentations using your uploaded
                learning materials.
              </p>
            </div>
          </div>

          <div
            className="px-6 pb-6 md:px-8 md:pb-8"
          >
            <p
              className="rounded-xl border px-4 py-3 text-xs leading-5"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted)',
              }}
            >
              Your files are stored in your account. Connecting their
              contents to AI learning tools will be implemented in a
              later development phase.
            </p>
          </div>
        </section>

        {/* Exit */}
        <div className="pb-4 pt-9 text-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition hover:opacity-70"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
              backgroundColor: 'var(--card)',
            }}
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
