'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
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
}

export default function EditableHostEvent() {
  const [content, setContent] = useState<HostEventContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<HostEventContent | null>(null);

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
      setContent(data);
      setEditForm(data);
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
        setContent(updatedContent);
        setEditForm(updatedContent);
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

  const handleAddListItem = () => {
    if (!editForm) return;
    setEditForm({ ...editForm, list_items: [...editForm.list_items, ''] });
  };

  const handleRemoveListItem = (index: number) => {
    if (!editForm) return;
    const newItems = editForm.list_items.filter((_, i) => i !== index);
    setEditForm({ ...editForm, list_items: newItems });
  };

  if (!content) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayContent = isEditing ? editForm! : content;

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
              <div>
                <label className="block text-sm font-semibold mb-2">Eyebrow</label>
                <input
                  type="text"
                  value={displayContent.eyebrow}
                  onChange={(e) => setEditForm({ ...editForm!, eyebrow: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={displayContent.title}
                  onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Subtitle</label>
                <textarea
                  value={displayContent.subtitle}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none resize-none"
                  rows={2}
                />
              </div>
            </div>
          </div>
        ) : (
          <SectionHeading
            eyebrow={displayContent.eyebrow}
            title={displayContent.title}
            subtitle={displayContent.subtitle}
          />
        )}

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-primary/5 to-secondary-green/5 rounded-2xl p-8 border border-primary/20">
            {isEditing ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Description</label>
                  <textarea
                    value={displayContent.description}
                    onChange={(e) => setEditForm({ ...editForm!, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-primary rounded-lg focus:outline-none resize-none"
                    rows={3}
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">List Items</label>
                  <div className="space-y-2">
                    {displayContent.list_items.map((item, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => handleListItemChange(index, e.target.value)}
                          className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                          placeholder="List item..."
                        />
                        <button
                          onClick={() => handleRemoveListItem(index)}
                          className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                          title="Remove"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={handleAddListItem}
                      className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold"
                    >
                      + Add Item
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Button Text</label>
                    <input
                      type="text"
                      value={displayContent.cta_text}
                      onChange={(e) => setEditForm({ ...editForm!, cta_text: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Button Link</label>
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
                <p className="text-gray-600 leading-relaxed mb-6">{displayContent.description}</p>
                <ul className="space-y-3 mb-8">
                  {displayContent.list_items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={displayContent.cta_href}
                  className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                >
                  {displayContent.cta_text}
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
