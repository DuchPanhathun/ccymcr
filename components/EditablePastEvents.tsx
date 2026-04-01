'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';
import SectionHeading from './SectionHeading';

interface PastEvent {
  id: string;
  title: string;
  date: string;
  attendees?: string;
  impact?: string;
  image_url?: string;
  date_sort?: string;
}

export default function EditablePastEvents() {
  const [events, setEvents] = useState<PastEvent[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingEvent, setEditingEvent] = useState<PastEvent | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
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
        spots?: string;
        description?: string;
        image_url?: string;
        date_sort?: string;
      };

      const pastEvents = (data as RawEvent[]).map((event) => ({
        id: event.id,
        title: event.title,
        date: event.date,
        attendees: event.spots, // Reuse spots field for attendees
        impact: event.description, // Reuse description for impact
        image_url: event.image_url,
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

  const handleSaveEvent = async () => {
    if (!editingEvent) return;

    setIsSaving(true);
    try {
      // Update the event in the database
      const response = await fetch('/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingEvent.id,
          title: editingEvent.title,
          date: editingEvent.date,
          spots: editingEvent.attendees,
          description: editingEvent.impact,
          image_url: editingEvent.image_url,
          date_sort: editingEvent.date_sort,
          // Keep other fields unchanged
          time: '',
          location: '',
          category: 'Past Event',
          price: '',
          display_order: 0,
        }),
      });

      if (response.ok) {
        const updatedEvent = await response.json();
        setEvents(events.map((e) => (e.id === updatedEvent.id ? {
          id: updatedEvent.id,
          title: updatedEvent.title,
          date: updatedEvent.date,
          attendees: updatedEvent.spots,
          impact: updatedEvent.description,
          image_url: updatedEvent.image_url,
          date_sort: updatedEvent.date_sort,
        } : e)));
      } else {
        alert('Failed to update event');
      }
      setEditingEvent(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save event');
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!editingEvent) return;

    setIsUploadingImage(true);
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

      setEditingEvent({ ...editingEvent, image_url: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const isKhmer = language === "km";

  return (
    <section className="py-20 bg-gray-50 relative group">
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
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
          >
            Done
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading align='middle' eyebrow={isKhmer ? 'ព្រឹត្តិការណ៍កន្លងមក' : 'Past Events'} title={isKhmer ? 'ចំណុចសំខាន់ៗថ្មីៗ' : 'Recent Highlights'} subtitle={isKhmer ? 'មើលអ្វីដែលយើងសម្រេចបានជាមួយគ្នា' : 'See what we&apos;ve accomplished together.'} />
        
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="relative">
              {isEditing && (
                <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                  <button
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
                </div>
              )}
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-secondary-green/20 mb-4 relative overflow-hidden">
                  {event.image_url && (
                    <Image
                      src={event.image_url}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{event.date}</p>
                <div className="space-y-2 text-sm">
                  {event.attendees && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{event.attendees}</span>
                    </div>
                  )}
                  {event.impact && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{event.impact}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingEvent && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-6">Edit Past Event</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Event Title</label>
                <input
                  type="text"
                  value={editingEvent.title}
                  onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Holiday Gift Drive 2025"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Date (Display)</label>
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
                <label className="block text-sm font-semibold mb-2">Attendees</label>
                <input
                  type="text"
                  value={editingEvent.attendees || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, attendees: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., 500+ participants"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Impact</label>
                <textarea
                  value={editingEvent.impact || ''}
                  onChange={(e) => setEditingEvent({ ...editingEvent, impact: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="e.g., Collected gifts for 2,000 children"
                />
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
                        if (file) handleImageUpload(file);
                      }}
                      disabled={isUploadingImage}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                    />
                  </label>
                  {isUploadingImage && (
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
                disabled={isSaving || !editingEvent.title}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
          </div>
        </div>
      )}
    </section>
  );
}
