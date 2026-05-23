'use client';

import { useState, useEffect, useMemo } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PastEventCollage from '@/components/PastEventCollage';
import { getCollageUrls } from '@/lib/eventCollage';
import { pickEventLocale } from '@/lib/eventLocale';
import { useSiteLanguage } from '@/lib/useSiteLanguage';

export type PastEventDetailInitial = {
  id: string;
  title: string;
  date: string;
  time: string | null;
  location: string | null;
  description: string | null;
  goal: string | null;
  spots: string | null;
  title_km: string | null;
  date_km: string | null;
  time_km: string | null;
  location_km: string | null;
  description_km: string | null;
  goal_km: string | null;
  spots_km: string | null;
  image_url: string | null;
  collage_image_urls: string[];
  date_sort: string | null;
  display_order: number;
  category: string;
  price: string;
  participants_girls: number | null;
  participants_boys: number | null;
  participants_nonbinary: number | null;
  participants_indigenous: number | null;
};

type Draft = {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  goal: string;
  attendees: string;
  title_km: string;
  date_km: string;
  time_km: string;
  location_km: string;
  description_km: string;
  goal_km: string;
  attendees_km: string;
  image_url: string;
  collage_image_urls: string[];
  date_sort: string;
  display_order: number;
  category: string;
  price: string;
  participants_girls: string;
  participants_boys: string;
  participants_nonbinary: string;
  participants_indigenous: string;
};

function toDraft(row: PastEventDetailInitial): Draft {
  return {
    title: row.title,
    date: row.date,
    time: row.time ?? '',
    location: row.location ?? '',
    description: row.description ?? '',
    goal: row.goal ?? '',
    attendees: row.spots ?? '',
    title_km: row.title_km ?? '',
    date_km: row.date_km ?? '',
    time_km: row.time_km ?? '',
    location_km: row.location_km ?? '',
    description_km: row.description_km ?? '',
    goal_km: row.goal_km ?? '',
    attendees_km: row.spots_km ?? '',
    image_url: row.image_url ?? '',
    collage_image_urls: [...row.collage_image_urls],
    date_sort: row.date_sort ?? '',
    display_order: row.display_order,
    category: row.category,
    price: row.price,
    participants_girls: row.participants_girls != null ? String(row.participants_girls) : '',
    participants_boys: row.participants_boys != null ? String(row.participants_boys) : '',
    participants_nonbinary: row.participants_nonbinary != null ? String(row.participants_nonbinary) : '',
    participants_indigenous: row.participants_indigenous != null ? String(row.participants_indigenous) : '',
  };
}

function eventFromApi(updated: Record<string, unknown>): PastEventDetailInitial {
  const s = (k: string) => (updated[k] != null ? String(updated[k]) : null);
  return {
    id: String(updated.id),
    title: String(updated.title ?? ''),
    date: String(updated.date ?? ''),
    time: s('time'),
    location: s('location'),
    description: s('description'),
    goal: s('goal'),
    spots: s('spots'),
    title_km: s('title_km'),
    date_km: s('date_km'),
    time_km: s('time_km'),
    location_km: s('location_km'),
    description_km: s('description_km'),
    goal_km: s('goal_km'),
    spots_km: s('spots_km'),
    image_url: s('image_url'),
    collage_image_urls: getCollageUrls({
      collage_image_urls: updated.collage_image_urls,
      collage_image_url: s('collage_image_url'),
    }),
    date_sort: s('date_sort'),
    display_order: typeof updated.display_order === 'number' ? updated.display_order : Number(updated.display_order) || 0,
    category: String(updated.category ?? ''),
    price: String(updated.price ?? ''),
    participants_girls: updated.participants_girls != null ? Number(updated.participants_girls) : null,
    participants_boys: updated.participants_boys != null ? Number(updated.participants_boys) : null,
    participants_nonbinary: updated.participants_nonbinary != null ? Number(updated.participants_nonbinary) : null,
    participants_indigenous: updated.participants_indigenous != null ? Number(updated.participants_indigenous) : null,
  };
}

export default function EditablePastEventDetail({ initialEvent }: { initialEvent: PastEventDetailInitial }) {
  const router = useRouter();
  const language = useSiteLanguage();
  const isKhmer = language === 'km';
  const [event, setEvent] = useState<PastEventDetailInitial>(initialEvent);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<Draft>(() => toDraft(initialEvent));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<'image_url' | 'collage' | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!cancelled) setIsAuthenticated(!!user);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- probe session once on mount
  }, []);

  useEffect(() => {
    if (!isEditing) {
      setEvent(initialEvent);
      setDraft(toDraft(initialEvent));
    }
  }, [initialEvent, isEditing]);

  const startEdit = () => {
    setDraft(toDraft(event));
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(toDraft(event));
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!draft.title.trim() && !draft.title_km.trim()) return;
    setIsSaving(true);
    try {
      const response = await fetch('/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: event.id,
          title: draft.title,
          date: draft.date,
          time: draft.time,
          location: draft.location,
          description: draft.description,
          goal: draft.goal,
          spots: draft.attendees,
          title_km: draft.title_km || null,
          date_km: draft.date_km || null,
          time_km: draft.time_km || null,
          location_km: draft.location_km || null,
          description_km: draft.description_km || null,
          goal_km: draft.goal_km || null,
          spots_km: draft.attendees_km || null,
          image_url: draft.image_url || null,
          collage_image_urls: draft.collage_image_urls,
          date_sort: draft.date_sort,
          category: draft.category,
          price: draft.price,
          display_order: draft.display_order,
          participants_girls: draft.participants_girls !== '' ? Number(draft.participants_girls) : null,
          participants_boys: draft.participants_boys !== '' ? Number(draft.participants_boys) : null,
          participants_nonbinary: draft.participants_nonbinary !== '' ? Number(draft.participants_nonbinary) : null,
          participants_indigenous: draft.participants_indigenous !== '' ? Number(draft.participants_indigenous) : null,
        }),
      });

      if (!response.ok) {
        alert('Failed to save changes');
        return;
      }

      const updated = await response.json();
      const next = eventFromApi(updated as Record<string, unknown>);
      setEvent(next);
      setDraft(toDraft(next));
      setIsEditing(false);
      router.refresh();
    } catch (e) {
      console.error(e);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (file: File, field: 'image_url') => {
    setUploadingField(field);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `event-images/${fileName}`;

      const { error: uploadError } = await supabase.storage.from('public-images').upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('public-images').getPublicUrl(filePath);
      setDraft((d) => ({ ...d, [field]: data.publicUrl }));
    } catch (err) {
      console.error(err);
      alert('Failed to upload image');
    } finally {
      setUploadingField(null);
    }
  };

  const handleCollageFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploadingField('collage');
    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `event-images/${fileName}`;
        const { error: uploadError } = await supabase.storage.from('public-images').upload(filePath, file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('public-images').getPublicUrl(filePath);
        setDraft((d) => ({ ...d, collage_image_urls: [...d.collage_image_urls, data.publicUrl] }));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to upload collage image');
    } finally {
      setUploadingField(null);
    }
  };

  const meta = useMemo(
    () => [
      {
        label: isKhmer ? 'កាលបរិច្ឆេទ' : 'Date',
        value: pickEventLocale(isKhmer, event.date_km, event.date) || '—',
        icon: 'calendar' as const,
      },
      {
        label: isKhmer ? 'ម៉ោង' : 'Time',
        value: pickEventLocale(isKhmer, event.time_km, event.time) || '—',
        icon: 'clock' as const,
      },
      {
        label: isKhmer ? 'ទីតាំង' : 'Location',
        value: pickEventLocale(isKhmer, event.location_km, event.location) || '—',
        icon: 'pin' as const,
      },
    ],
    [isKhmer, event.date_km, event.date, event.time_km, event.time, event.location_km, event.location]
  );

  const displayTitle = pickEventLocale(isKhmer, event.title_km, event.title);
  const displayGoal = pickEventLocale(isKhmer, event.goal_km, event.goal);
  const displayDescription = pickEventLocale(isKhmer, event.description_km, event.description);
  const displaySpots = pickEventLocale(isKhmer, event.spots_km, event.spots);

  return (
    <article className="min-h-screen bg-gray-50 pb-20 relative group">
      {isAuthenticated && !isEditing && (
        <button
          type="button"
          onClick={startEdit}
          className="fixed top-20 right-4 z-50 p-2.5 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all border border-gray-200"
          title="Edit this event"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
      )}

      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-4xl px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/resources#events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-[#0d8a40] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Events
          </Link>
          {isAuthenticated && isEditing && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={cancelEdit}
                disabled={isSaving}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || (!draft.title.trim() && !draft.title_km.trim())}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold text-sm disabled:opacity-50"
              >
                {isSaving ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          )}
        </div>
      </div>

      {!isEditing && event.image_url && (
        <div className="relative w-full aspect-[21/9] max-h-[min(50vh,520px)] bg-gray-200">
          <Image
            src={event.image_url}
            alt={event.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {isEditing && (
        <div className="mx-auto max-w-6xl px-6 pt-6">
          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/80 p-4 mb-2">
            <p className="text-sm font-semibold text-gray-800 mb-2">Cover / hero image (full width banner)</p>
            {draft.image_url && (
              <div className="relative w-full aspect-[21/9] max-h-[280px] rounded-lg overflow-hidden bg-gray-100 mb-3">
                <Image src={draft.image_url} alt="Hero preview" fill className="object-cover" sizes="(max-width: 1152px) 100vw, 1152px" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file, 'image_url');
              }}
              disabled={uploadingField !== null}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-primary file:text-white file:cursor-pointer disabled:opacity-50 mb-2"
            />
            {uploadingField === 'image_url' && <p className="text-xs text-primary">Uploading…</p>}
            <input
              type="text"
              value={draft.image_url}
              onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm"
              placeholder="Or paste image URL"
            />
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-6xl px-6 relative z-10 ${
          !isEditing && event.image_url ? 'py-8 md:py-10 lg:py-12' : 'py-8 md:py-12'
        }`}
      >
        {!isEditing ? (
          <div
            className={
              event.collage_image_urls.length > 0
                ? 'flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10 xl:gap-14'
                : ''
            }
          >
            <div className="flex-1 min-w-0">
              <h1
                className={`text-3xl md:text-4xl font-bold text-gray-900 mb-6 ${
                  isKhmer && event.title_km?.trim() ? 'font-khmer' : ''
                }`}
              >
                {displayTitle}
              </h1>

              <div className={`space-y-3 mb-8 text-gray-700 ${isKhmer ? 'font-khmer' : ''}`}>
                {meta.map((item) => (
                  <div key={item.label} className="flex items-start gap-3 text-sm md:text-base">
                    {item.icon === 'calendar' && (
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                    {item.icon === 'clock' && (
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {item.icon === 'pin' && (
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    <span>
                      <span className="sr-only">{item.label}: </span>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {displayGoal.trim() && (
                <section className="mb-8 border-l-4 border-primary pl-5">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-primary mb-2">
                    {isKhmer ? 'គោលបំណង' : 'Goal'}
                  </h2>
                  <p
                    className={`text-gray-800 leading-relaxed whitespace-pre-wrap ${
                      isKhmer && event.goal_km?.trim() ? 'font-khmer' : ''
                    }`}
                  >
                    {displayGoal.trim()}
                  </p>
                </section>
              )}

              {(event.participants_girls != null || event.participants_boys != null || event.participants_nonbinary != null || event.participants_indigenous != null) && (
                <section className="mb-8">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-primary mb-3">
                    {isKhmer ? 'អ្នកចូលរួម' : 'Participants'}
                  </h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {event.participants_girls != null && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <span className="font-semibold text-gray-900">{event.participants_girls}</span>
                        <span>{isKhmer ? 'ស្រី' : 'Girls'}</span>
                      </div>
                    )}
                    {event.participants_boys != null && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <span className="font-semibold text-gray-900">{event.participants_boys}</span>
                        <span>{isKhmer ? 'ប្រុស' : 'Boys'}</span>
                      </div>
                    )}
                    {event.participants_nonbinary != null && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <span className="font-semibold text-gray-900">{event.participants_nonbinary}</span>
                        <span>{isKhmer ? 'អ្នកប្លែងយេនឌ័រ' : 'Non-binary'}</span>
                      </div>
                    )}
                    {event.participants_indigenous != null && (
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <span className="font-semibold text-gray-900">{event.participants_indigenous}</span>
                        <span>{isKhmer ? 'សុំមិនឆ្លើយ' : 'Not Prefer to say'}</span>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {displayDescription.trim() && (
                <section className="mb-8">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">
                    {isKhmer ? 'អំពីកម្មវិធីនេះ' : 'About this event'}
                  </h2>
                  <p
                    className={`text-gray-700 leading-relaxed whitespace-pre-wrap ${
                      isKhmer && event.description_km?.trim() ? 'font-khmer' : ''
                    }`}
                  >
                    {displayDescription.trim()}
                  </p>
                </section>
              )}

              {/* {displaySpots.trim() && (
                <div
                  className={`flex items-center gap-2 text-gray-700 pt-6 border-t border-gray-200 ${
                    isKhmer && event.spots_km?.trim() ? 'font-khmer' : ''
                  }`}
                >
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{displaySpots.trim()}</span>
                </div>
              )} */}
            </div>

            {event.collage_image_urls.length > 0 && (
              <aside className="w-full lg:w-[min(38%,380px)] xl:w-[min(36%,420px)] shrink-0 lg:sticky lg:top-28 self-start">
                <h2 className="text-lg font-bold text-gray-900 mb-3 lg:sr-only">Photo collage</h2>
                <PastEventCollage urls={event.collage_image_urls} altPrefix={displayTitle} sizes="420px" />
              </aside>
            )}
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Edit past event</h2>
              <p className="text-xs text-gray-500 -mt-1 mb-2">Provide at least one title (English or Khmer).</p>
              <div>
                <label className="block text-sm font-semibold mb-2">Event title (English)</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Date (display, English)</label>
                <input
                  type="text"
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Date (sort)</label>
                <input
                  type="date"
                  value={draft.date_sort}
                  onChange={(e) => setDraft({ ...draft, date_sort: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Must stay in the past for this page to remain visible.</p>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Time (English)</label>
                <input
                  type="text"
                  value={draft.time}
                  onChange={(e) => setDraft({ ...draft, time: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Location (English)</label>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Attendees (English)</label>
                <input
                  type="text"
                  value={draft.attendees}
                  onChange={(e) => setDraft({ ...draft, attendees: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Goal (English)</label>
                <textarea
                  value={draft.goal}
                  onChange={(e) => setDraft({ ...draft, goal: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Description (English)</label>
                <textarea
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={5}
                />
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-4">
                <p className="text-sm font-semibold text-gray-800">Khmer (ខ្មែរ) — optional</p>
                <div>
                  <label className="block text-sm font-semibold mb-2">ចំណងជើង / Title (Khmer)</label>
                  <input
                    type="text"
                    value={draft.title_km}
                    onChange={(e) => setDraft({ ...draft, title_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">កាលបរិច្ឆេទ (បង្ហាញ) / Date display (Khmer)</label>
                  <input
                    type="text"
                    value={draft.date_km}
                    onChange={(e) => setDraft({ ...draft, date_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ម៉ោង / Time (Khmer)</label>
                  <input
                    type="text"
                    value={draft.time_km}
                    onChange={(e) => setDraft({ ...draft, time_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ទីតាំង / Location (Khmer)</label>
                  <input
                    type="text"
                    value={draft.location_km}
                    onChange={(e) => setDraft({ ...draft, location_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">អ្នកចូលរួម / Attendees (Khmer)</label>
                  <input
                    type="text"
                    value={draft.attendees_km}
                    onChange={(e) => setDraft({ ...draft, attendees_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">គោលបំណង / Goal (Khmer)</label>
                  <textarea
                    value={draft.goal_km}
                    onChange={(e) => setDraft({ ...draft, goal_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ពិពណ៌នា / Description (Khmer)</label>
                  <textarea
                    value={draft.description_km}
                    onChange={(e) => setDraft({ ...draft, description_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                    rows={5}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-4">
                <p className="text-sm font-semibold text-gray-800">Participant breakdown — optional</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Girls</label>
                    <input
                      type="number"
                      min="0"
                      value={draft.participants_girls}
                      onChange={(e) => setDraft({ ...draft, participants_girls: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="e.g. 190"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Boys</label>
                    <input
                      type="number"
                      min="0"
                      value={draft.participants_boys}
                      onChange={(e) => setDraft({ ...draft, participants_boys: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="e.g. 23"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Non-binary</label>
                    <input
                      type="number"
                      min="0"
                      value={draft.participants_nonbinary}
                      onChange={(e) => setDraft({ ...draft, participants_nonbinary: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="e.g. 3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Indigenous</label>
                    <input
                      type="number"
                      min="0"
                      value={draft.participants_indigenous}
                      onChange={(e) => setDraft({ ...draft, participants_indigenous: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="e.g. 23"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Photo collage</label>
                <p className="text-xs text-gray-500 mb-2">Add several photos; they appear together in one frame on this page and on the card.</p>
                {draft.collage_image_urls.length > 0 && (
                  <div className="mb-3 space-y-2">
                    <PastEventCollage urls={draft.collage_image_urls} altPrefix="Preview" sizes="896px" />
                    <ul className="space-y-1">
                      {draft.collage_image_urls.map((url, idx) => (
                        <li key={`${url}-${idx}`} className="flex items-center gap-2 text-xs">
                          <span className="truncate flex-1 text-gray-600">{url}</span>
                          <button
                            type="button"
                            className="shrink-0 text-red-600 font-semibold hover:underline"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                collage_image_urls: draft.collage_image_urls.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => void handleCollageFiles(e.target.files)}
                  disabled={uploadingField !== null}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-primary file:text-white file:cursor-pointer disabled:opacity-50 mb-2"
                />
                {uploadingField === 'collage' && <p className="text-xs text-primary mb-2">Uploading…</p>}
                <div className="flex gap-2">
                  <input
                    type="url"
                    id="collage-paste-url"
                    className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg text-sm"
                    placeholder="Paste image URL to add"
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter') return;
                      e.preventDefault();
                      const el = e.currentTarget;
                      const v = el.value.trim();
                      if (!v) return;
                      setDraft((d) => ({ ...d, collage_image_urls: [...d.collage_image_urls, v] }));
                      el.value = '';
                    }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Press Enter in the URL field to add.</p>
              </div>
          </div>
        )}
      </div>
    </article>
  );
}
