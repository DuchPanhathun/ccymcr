'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from './SectionHeading';
import PastEventCollage from './PastEventCollage';
import { getCollageUrls } from '@/lib/eventCollage';
import { pickEventLocale } from '@/lib/eventLocale';

interface PastEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  description?: string;
  goal?: string;
  attendees?: string;
  title_km?: string;
  date_km?: string;
  time_km?: string;
  location_km?: string;
  description_km?: string;
  goal_km?: string;
  spots_km?: string;
  image_url?: string;
  collage_image_urls: string[];
  date_sort?: string;
}

export default function EditablePastEvents() {
  const [events, setEvents] = useState<PastEvent[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingEvent, setEditingEvent] = useState<PastEvent | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<'image_url' | 'collage' | null>(null);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // fetchEvents and checkAuth are stable enough for this effect; avoid reporting missing deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchEvents();
    checkAuth();
    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchEvents = async () => {
    const response = await fetch('/api/events?filter=past');
    if (response.ok) {
      const data = await response.json();
      // Map to only show past event fields
      type RawEvent = {
        id: string;
        title: string;
        date: string;
        time?: string;
        location?: string;
        spots?: string;
        description?: string;
        goal?: string;
        image_url?: string;
        collage_image_url?: string;
        collage_image_urls?: unknown;
        date_sort?: string;
        title_km?: string;
        date_km?: string;
        time_km?: string;
        location_km?: string;
        description_km?: string;
        goal_km?: string;
        spots_km?: string;
      };

      const pastEvents = (data as RawEvent[]).map((event) => ({
        id: event.id,
        title: event.title,
        date: event.date,
        time: event.time,
        location: event.location,
        description: event.description,
        goal: event.goal,
        attendees: event.spots,
        title_km: event.title_km,
        date_km: event.date_km,
        time_km: event.time_km,
        location_km: event.location_km,
        description_km: event.description_km,
        goal_km: event.goal_km,
        spots_km: event.spots_km,
        image_url: event.image_url,
        collage_image_urls: getCollageUrls({
          collage_image_urls: event.collage_image_urls,
          collage_image_url: event.collage_image_url ?? null,
        }),
        date_sort: event.date_sort,
      }));
      setEvents(pastEvents);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingEvent(null);
  };

  const handleEditEvent = (event: PastEvent) => {
    setEditingEvent(event);
  };

  const handleAddEvent = () => {
    setEditingEvent({
      id: '__new__',
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      goal: '',
      attendees: '',
      title_km: '',
      date_km: '',
      time_km: '',
      location_km: '',
      description_km: '',
      goal_km: '',
      spots_km: '',
      image_url: '',
      collage_image_urls: [],
      date_sort: '',
    });
  };

  const handleSaveEvent = async () => {
    if (!editingEvent) return;
    if (!editingEvent.title?.trim() && !editingEvent.title_km?.trim()) return;

    const isNew = editingEvent.id === '__new__';
    setIsSaving(true);
    try {
      const payload = {
        title: editingEvent.title,
        date: editingEvent.date,
        time: editingEvent.time ?? '',
        location: editingEvent.location ?? '',
        description: editingEvent.description ?? '',
        goal: editingEvent.goal ?? '',
        spots: editingEvent.attendees,
        title_km: editingEvent.title_km ?? null,
        date_km: editingEvent.date_km ?? null,
        time_km: editingEvent.time_km ?? null,
        location_km: editingEvent.location_km ?? null,
        description_km: editingEvent.description_km ?? null,
        goal_km: editingEvent.goal_km ?? null,
        spots_km: editingEvent.spots_km ?? null,
        image_url: editingEvent.image_url,
        collage_image_urls: editingEvent.collage_image_urls,
        date_sort: editingEvent.date_sort,
        category: 'Past Event',
        price: '',
        display_order: 0,
      };

      const response = await fetch('/api/events', {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isNew ? payload : { ...payload, id: editingEvent.id }),
      });

      if (response.ok) {
        const savedEvent = await response.json();
        const mapped: PastEvent = {
          id: savedEvent.id,
          title: savedEvent.title,
          date: savedEvent.date,
          time: savedEvent.time,
          location: savedEvent.location,
          description: savedEvent.description,
          goal: savedEvent.goal,
          attendees: savedEvent.spots,
          title_km: savedEvent.title_km,
          date_km: savedEvent.date_km,
          time_km: savedEvent.time_km,
          location_km: savedEvent.location_km,
          description_km: savedEvent.description_km,
          goal_km: savedEvent.goal_km,
          spots_km: savedEvent.spots_km,
          image_url: savedEvent.image_url,
          collage_image_urls: getCollageUrls({
            collage_image_urls: savedEvent.collage_image_urls,
            collage_image_url: savedEvent.collage_image_url ?? null,
          }),
          date_sort: savedEvent.date_sort,
        };
        if (isNew) {
          setEvents([mapped, ...events]);
        } else {
          setEvents(events.map((e) => (e.id === mapped.id ? mapped : e)));
        }
      } else {
        alert(isNew ? 'Failed to add event' : 'Failed to update event');
      }
      setEditingEvent(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save event');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event? This cannot be undone.')) return;
    try {
      const response = await fetch(`/api/events?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        setEvents(events.filter((e) => e.id !== id));
      } else {
        alert('Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Failed to delete event');
    }
  };

  const handleImageUpload = async (file: File, field: 'image_url') => {
    if (!editingEvent) return;

    setUploadingField(field);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `event-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditingEvent({ ...editingEvent, [field]: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setUploadingField(null);
    }
  };

  const handleCollageFiles = async (files: FileList | null) => {
    if (!editingEvent || !files?.length) return;
    setUploadingField('collage');
    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `event-images/${fileName}`;
        const { error: uploadError } = await supabase.storage.from('public-images').upload(filePath, file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('public-images').getPublicUrl(filePath);
        setEditingEvent((e) =>
          e ? { ...e, collage_image_urls: [...e.collage_image_urls, data.publicUrl] } : e
        );
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload collage image');
    } finally {
      setUploadingField(null);
    }
  };

  const isKhmer = language === "km";

  return (
    <section id="events" className="py-20 bg-gray-50 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Past Events"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
      )}

      {isEditing && (
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button
            onClick={handleAddEvent}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Event
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
          >
            Done
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6">
        {/* <SectionHeading align='middle' title={isKhmer ? 'ចំណុចសំខាន់ៗថ្មីៗ' : 'Recent Highlights'} subtitle={isKhmer ? 'មើលអ្វីដែលយើងសម្រេចបានជាមួយគ្នា' : 'See what we&apos;ve accomplished together.'} />
         */}
        <div className="grid md:grid-cols-3 gap-8 md:items-stretch">
          {events.map((event) => {
            const cardTitle = pickEventLocale(isKhmer, event.title_km, event.title);
            const cardDate = pickEventLocale(isKhmer, event.date_km, event.date) || '—';
            const cardTime = pickEventLocale(isKhmer, event.time_km, event.time) || '—';
            const cardLocation = pickEventLocale(isKhmer, event.location_km, event.location) || '—';
            const cardGoal = pickEventLocale(isKhmer, event.goal_km, event.goal);
            const cardDescription = pickEventLocale(isKhmer, event.description_km, event.description);
            const cardAttendees = pickEventLocale(isKhmer, event.spots_km, event.attendees);
            const cardInner = (
              <div className="bg-white p-8 rounded-xl shadow-md transition-shadow h-full min-h-0 flex flex-col">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-secondary-green/20 mb-4 relative overflow-hidden shrink-0">
                  {event.image_url && (
                    <Image
                      src={event.image_url}
                      alt={cardTitle}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-3 shrink-0 ${isKhmer && event.title_km?.trim() ? 'font-khmer' : ''}`}>
                  {cardTitle}
                </h3>

                <div className={`space-y-2 mb-4 text-sm text-gray-600 shrink-0 ${isKhmer ? 'font-khmer' : ''}`}>
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className={cardDate !== '—' ? '' : 'text-gray-400'}>
                      {cardDate}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className={cardTime !== '—' ? '' : 'text-gray-400'}>
                      {cardTime}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className={cardLocation !== '—' ? '' : 'text-gray-400'}>
                      {cardLocation}
                    </span>
                  </div>
                </div>

                {cardGoal.trim() && (
                  <p
                    className={`text-primary/90 text-sm font-medium leading-snug mb-3 line-clamp-1 overflow-hidden break-words shrink-0 ${isKhmer && event.goal_km?.trim() ? 'font-khmer' : ''}`}
                  >
                    {cardGoal.trim()}
                  </p>
                )}

                {cardDescription.trim() && (
                  <p
                    className={`text-gray-600 text-sm leading-relaxed mb-0 line-clamp-2 overflow-hidden break-words shrink-0 ${isKhmer && event.description_km?.trim() ? 'font-khmer' : ''}`}
                  >
                    {cardDescription.trim()}
                  </p>
                )}

                {/* <div className="mt-auto pt-4 flex flex-col gap-4 shrink-0">
                  {cardAttendees.trim() && (
                    <div
                      className={`flex items-center gap-2 text-sm text-gray-600 pt-3 border-t border-gray-100 ${isKhmer && event.spots_km?.trim() ? 'font-khmer' : ''}`}
                    >
                      <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{cardAttendees.trim()}</span>
                    </div>
                  )}

                  {!isEditing && (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      View full story
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  )}
                </div> */}
              </div>
            );

            return (
              <div key={event.id} className="relative h-full min-h-0 flex flex-col">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      type="button"
                      onClick={() => handleEditEvent(event)}
                      className="p-2 bg-primary text-white rounded-full shadow-lg hover:bg-[#0d8a40] transition-all"
                      title="Edit"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(event.id)}
                      className="p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
                      title="Delete"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                )}
                {!isEditing ? (
                  <Link
                    href={`/past-events/${event.id}`}
                    className="block h-full min-h-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  cardInner
                )}
              </div>
            );
          })}
        </div>
      </div>

      {editingEvent && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-6">{editingEvent.id === '__new__' ? 'Add Past Event' : 'Edit Past Event'}</h3>

            <div className="space-y-4">
              <p className="text-xs text-gray-500">At least one title (English or Khmer) is required.</p>
              <div>
                <label className="block text-sm font-semibold mb-2">Event title (English)</label>
                <input
                  type="text"
                  value={editingEvent.title}
                  onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Holiday Gift Drive 2025"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Date (display, English)</label>
                <input
                  type="text"
                  value={editingEvent.date}
                  onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., December 2025"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Date (Sort)</label>
                <input
                  type="date"
                  value={editingEvent.date_sort || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, date_sort: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">This date determines if event shows in &ldquo;Past Events&rdquo; section</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Time (English)</label>
                <input
                  type="text"
                  value={editingEvent.time || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, time: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., 8:00 AM - 12:00 PM"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Location (English)</label>
                <input
                  type="text"
                  value={editingEvent.location || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Central Park, New York"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Attendees (English)</label>
                <input
                  type="text"
                  value={editingEvent.attendees || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, attendees: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., 500+ participants"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Goal (English)</label>
                <textarea
                  value={editingEvent.goal || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, goal: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="What we set out to achieve (shown on the card and detail page)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description (English)</label>
                <textarea
                  value={editingEvent.description || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={4}
                  placeholder="e.g., Participate in our charity run to raise awareness and funds..."
                />
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-4">
                <p className="text-sm font-semibold text-gray-800">Khmer (ខ្មែរ) — optional</p>
                <div>
                  <label className="block text-sm font-semibold mb-2">ចំណងជើង / Title (Khmer)</label>
                  <input
                    type="text"
                    value={editingEvent.title_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, title_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">កាលបរិច្ឆេទ (បង្ហាញ) / Date display (Khmer)</label>
                  <input
                    type="text"
                    value={editingEvent.date_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, date_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ម៉ោង / Time (Khmer)</label>
                  <input
                    type="text"
                    value={editingEvent.time_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, time_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ទីតាំង / Location (Khmer)</label>
                  <input
                    type="text"
                    value={editingEvent.location_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, location_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">អ្នកចូលរួម / Attendees (Khmer)</label>
                  <input
                    type="text"
                    value={editingEvent.spots_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, spots_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">គោលបំណង / Goal (Khmer)</label>
                  <textarea
                    value={editingEvent.goal_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, goal_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">ពិពណ៌នា / Description (Khmer)</label>
                  <textarea
                    value={editingEvent.description_km || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, description_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                    rows={4}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Event Image</label>
                {editingEvent.image_url && (
                  <div className="mb-3 relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={editingEvent.image_url}
                      alt="Event preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <label className="block">
                    <span className="sr-only">Choose image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file, 'image_url');
                      }}
                      disabled={uploadingField !== null}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                    />
                  </label>
                  {uploadingField === 'image_url' && (
                    <p className="text-xs text-primary">Uploading image...</p>
                  )}
                  <input
                    type="text"
                    value={editingEvent.image_url || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, image_url: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                    placeholder="Or paste image URL"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Photo collage</label>
                <p className="text-xs text-gray-500 mb-2">Several photos shown together in one frame on the card and detail page.</p>
                {editingEvent.collage_image_urls.length > 0 && (
                  <div className="mb-3 space-y-2">
                    <PastEventCollage urls={editingEvent.collage_image_urls} altPrefix="Preview" sizes="600px" />
                    <ul className="space-y-1 max-h-32 overflow-y-auto">
                      {editingEvent.collage_image_urls.map((url, idx) => (
                        <li key={`${url}-${idx}`} className="flex items-center gap-2 text-xs">
                          <span className="truncate flex-1 text-gray-600">{url}</span>
                          <button
                            type="button"
                            className="shrink-0 text-red-600 font-semibold hover:underline"
                            onClick={() =>
                              setEditingEvent({
                                ...editingEvent,
                                collage_image_urls: editingEvent.collage_image_urls.filter((_, i) => i !== idx),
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
                <div className="space-y-2">
                  <label className="block">
                    <span className="sr-only">Add collage photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => void handleCollageFiles(e.target.files)}
                      disabled={uploadingField !== null}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                    />
                  </label>
                  {uploadingField === 'collage' && (
                    <p className="text-xs text-primary">Uploading collage...</p>
                  )}
                  <input
                    type="url"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                    placeholder="Paste image URL, then press Enter"
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter' || !editingEvent) return;
                      e.preventDefault();
                      const v = e.currentTarget.value.trim();
                      if (!v) return;
                      setEditingEvent({
                        ...editingEvent,
                        collage_image_urls: [...editingEvent.collage_image_urls, v],
                      });
                      e.currentTarget.value = '';
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditingEvent(null)}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEvent}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={
                  isSaving ||
                  (!editingEvent.title?.trim() && !editingEvent.title_km?.trim())
                }
              >
                {isSaving ? 'Saving...' : editingEvent.id === '__new__' ? 'Add Event' : 'Save Changes'}
              </button>
            </div>
          </div>
          </div>
        </div>
      )}
    </section>
  );
}
