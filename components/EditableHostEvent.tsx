'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useSiteLanguage } from '@/lib/useSiteLanguage';
import SectionHeading from './SectionHeading';

interface HostEventContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  list_items: string[];
  cta_text: string;
  cta_href: string;
  eyebrow_km?: string | null;
  title_km?: string | null;
  subtitle_km?: string | null;
  description_km?: string | null;
  list_items_km?: string[] | null;
  cta_text_km?: string | null;
}

function normalizeHostEvent(data: HostEventContent): HostEventContent {
  const items = data.list_items;
  const km = data.list_items_km ?? [];
  const list_items_km = items.map((_, i) => km[i] ?? '');
  return { ...data, list_items_km };
}

function pickLocalized(
  isKhmer: boolean,
  en: string,
  km: string | null | undefined
): string {
  if (isKhmer && km?.trim()) return km;
  return en;
}

export default function EditableHostEvent() {
  const [content, setContent] = useState<HostEventContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<HostEventContent | null>(null);
  const language = useSiteLanguage();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchContent = async () => {
    const response = await fetch('/api/host-event');
    if (response.ok) {
      const data = await response.json();
      const normalized = normalizeHostEvent(data);
      setContent(normalized);
      setEditForm(normalized);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(content);
  };

  const handleSave = async () => {
    if (!editForm) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/host-event', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedContent = await response.json();
        const normalized = normalizeHostEvent(updatedContent);
        setContent(normalized);
        setEditForm(normalized);
        setIsEditing(false);
      } else {
        alert('Failed to save changes');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleListItemChange = (index: number, value: string) => {
    if (!editForm) return;
    const newItems = [...editForm.list_items];
    newItems[index] = value;
    setEditForm({ ...editForm, list_items: newItems });
  };

  const handleListItemKmChange = (index: number, value: string) => {
    if (!editForm) return;
    const km = [...(editForm.list_items_km ?? [])];
    while (km.length < editForm.list_items.length) km.push('');
    km[index] = value;
    setEditForm({ ...editForm, list_items_km: km });
  };

  const handleAddListItem = () => {
    if (!editForm) return;
    const km = [...(editForm.list_items_km ?? [])];
    while (km.length < editForm.list_items.length) km.push('');
    setEditForm({
      ...editForm,
      list_items: [...editForm.list_items, ''],
      list_items_km: [...km, ''],
    });
  };

  const handleRemoveListItem = (index: number) => {
    if (!editForm) return;
    const newItems = editForm.list_items.filter((_, i) => i !== index);
    const km = (editForm.list_items_km ?? []).filter((_, i) => i !== index);
    setEditForm({ ...editForm, list_items: newItems, list_items_km: km });
  };

  if (!content) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayContent = isEditing ? editForm! : content;
  const isKhmer = language === 'km';
  const viewEyebrow = pickLocalized(isKhmer, displayContent.eyebrow, displayContent.eyebrow_km);
  const viewTitle = pickLocalized(isKhmer, displayContent.title, displayContent.title_km);
  const viewSubtitle = pickLocalized(isKhmer, displayContent.subtitle, displayContent.subtitle_km);
  const viewDescription = pickLocalized(
    isKhmer,
    displayContent.description,
    displayContent.description_km
  );
  const viewCtaText = pickLocalized(isKhmer, displayContent.cta_text, displayContent.cta_text_km);
  const kmList = displayContent.list_items_km ?? [];

  return (
    <section className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Host Event Section"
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
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all disabled:opacity-50"
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6">
        {isEditing ? (
          <div className="mb-8">
            <div className="space-y-4 mb-6">
              <p className="text-sm text-gray-500">
                Optional Khmer fields: when the site language is Khmer, these are shown when filled; otherwise English is used.
              </p>
              <div>
                <label className="block text-sm font-semibold mb-2">Eyebrow (English)</label>
                <input
                  type="text"
                  value={displayContent.eyebrow}
                  onChange={(e) => setEditForm({ ...editForm!, eyebrow: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Eyebrow (Khmer)</label>
                <input
                  type="text"
                  value={displayContent.eyebrow_km ?? ''}
                  onChange={(e) => setEditForm({ ...editForm!, eyebrow_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none font-khmer"
                  lang="km"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Title (English)</label>
                <input
                  type="text"
                  value={displayContent.title}
                  onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Title (Khmer)</label>
                <input
                  type="text"
                  value={displayContent.title_km ?? ''}
                  onChange={(e) => setEditForm({ ...editForm!, title_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none font-khmer"
                  lang="km"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Subtitle (English)</label>
                <textarea
                  value={displayContent.subtitle}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none resize-none"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Subtitle (Khmer)</label>
                <textarea
                  value={displayContent.subtitle_km ?? ''}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none resize-none font-khmer"
                  rows={2}
                  lang="km"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className={isKhmer ? 'font-khmer' : ''}>
            <SectionHeading
              align='middle'
              eyebrow={viewEyebrow}
              title={viewTitle}
              subtitle={viewSubtitle}
            />
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-primary/5 to-secondary-green/5 rounded-2xl p-8 border border-primary/20">
            {isEditing ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Description (English)</label>
                  <textarea
                    value={displayContent.description}
                    onChange={(e) => setEditForm({ ...editForm!, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none resize-none"
                    rows={3}
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Description (Khmer)</label>
                  <textarea
                    value={displayContent.description_km ?? ''}
                    onChange={(e) => setEditForm({ ...editForm!, description_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none resize-none font-khmer"
                    rows={3}
                    lang="km"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">List items</label>
                  <p className="text-sm text-gray-500 mb-3">
                    English and Khmer lines align by row; add or remove applies to both.
                  </p>
                  <div className="space-y-4">
                    {displayContent.list_items.map((item, index) => (
                      <div key={index} className="space-y-2 rounded-lg border border-gray-200 p-3 bg-white/80">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleListItemChange(index, e.target.value)}
                            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                            placeholder="List item (English)..."
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveListItem(index)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all shrink-0"
                            title="Remove"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        <input
                          type="text"
                          value={kmList[index] ?? ''}
                          onChange={(e) => handleListItemKmChange(index, e.target.value)}
                          className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none font-khmer"
                          placeholder="ធាតុបញ្ជី (ខ្មែរ)..."
                          lang="km"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddListItem}
                      className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold"
                    >
                      + Add Item
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Button text (English)</label>
                    <input
                      type="text"
                      value={displayContent.cta_text}
                      onChange={(e) => setEditForm({ ...editForm!, cta_text: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Button text (Khmer)</label>
                    <input
                      type="text"
                      value={displayContent.cta_text_km ?? ''}
                      onChange={(e) => setEditForm({ ...editForm!, cta_text_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                      lang="km"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Button link</label>
                    <input
                      type="text"
                      value={displayContent.cta_href}
                      onChange={(e) => setEditForm({ ...editForm!, cta_href: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <p
                  className={`text-gray-600 leading-relaxed mb-6 ${isKhmer && displayContent.description_km?.trim() ? 'font-khmer' : ''}`}
                >
                  {viewDescription}
                </p>
                <ul className="space-y-3 mb-8">
                  {displayContent.list_items.map((item, index) => {
                    const line = pickLocalized(isKhmer, item, kmList[index]);
                    const useKhmerFont = isKhmer && !!kmList[index]?.trim();
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={`text-gray-700 ${useKhmerFont ? 'font-khmer' : ''}`}>{line}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex justify-center">
                  <a
                    href={displayContent.cta_href}
                    className={`inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${isKhmer && displayContent.cta_text_km?.trim() ? 'font-khmer' : ''}`}
                  >
                    {viewCtaText}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
