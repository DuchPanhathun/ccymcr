'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';

interface MissionContent {
  id: string;
  mission_eyebrow: string;
  mission_title: string;
  mission_paragraph_1: string;
  mission_paragraph_2: string;
  vision_eyebrow: string;
  vision_title: string;
  vision_paragraph_1: string;
  vision_paragraph_2: string;
}

export default function EditableMissionContent() {
  const [content, setContent] = useState<MissionContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<MissionContent | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchMissionContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchMissionContent = async () => {
    const response = await fetch('/api/mission');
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
      const response = await fetch('/api/mission', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedContent = await response.json();
        setContent(updatedContent);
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

  if (!content) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayContent = isEditing ? editForm! : content;

  return (
    <>
      <section className="py-20 bg-white relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Mission Section"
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
          <div className="grid md:grid-cols-2 gap-16">
            <div className="flex flex-col justify-center">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={displayContent.mission_eyebrow}
                    onChange={(e) => setEditForm({ ...editForm!, mission_eyebrow: e.target.value })}
                    className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4 self-start border-2 border-primary"
                    placeholder="Eyebrow text"
                  />
                  <input
                    type="text"
                    value={displayContent.mission_title}
                    onChange={(e) => setEditForm({ ...editForm!, mission_title: e.target.value })}
                    className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight border-2 border-primary rounded-lg p-3"
                    placeholder="Title"
                  />
                  <textarea
                    value={displayContent.mission_paragraph_1}
                    onChange={(e) => setEditForm({ ...editForm!, mission_paragraph_1: e.target.value })}
                    className="text-lg text-gray-600 leading-relaxed mb-4 border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                    placeholder="Paragraph 1"
                  />
                  <textarea
                    value={displayContent.mission_paragraph_2}
                    onChange={(e) => setEditForm({ ...editForm!, mission_paragraph_2: e.target.value })}
                    className="text-lg text-gray-600 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                    placeholder="Paragraph 2"
                  />
                </>
              ) : (
                <>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4 self-start">
                    {displayContent.mission_eyebrow}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    {displayContent.mission_title}
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed mb-4">
                    {displayContent.mission_paragraph_1}
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {displayContent.mission_paragraph_2}
                  </p>
                </>
              )}
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-xl" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Vision Section"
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

        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary-blue/20 to-primary/20 shadow-xl order-2 md:order-1" />
            <div className="flex flex-col justify-center order-1 md:order-2">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={displayContent.vision_eyebrow}
                    onChange={(e) => setEditForm({ ...editForm!, vision_eyebrow: e.target.value })}
                    className="inline-block px-4 py-1.5 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-sm mb-4 self-start border-2 border-primary"
                    placeholder="Eyebrow text"
                  />
                  <input
                    type="text"
                    value={displayContent.vision_title}
                    onChange={(e) => setEditForm({ ...editForm!, vision_title: e.target.value })}
                    className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight border-2 border-primary rounded-lg p-3"
                    placeholder="Title"
                  />
                  <textarea
                    value={displayContent.vision_paragraph_1}
                    onChange={(e) => setEditForm({ ...editForm!, vision_paragraph_1: e.target.value })}
                    className="text-lg text-gray-600 leading-relaxed mb-4 border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                    placeholder="Paragraph 1"
                  />
                  <textarea
                    value={displayContent.vision_paragraph_2}
                    onChange={(e) => setEditForm({ ...editForm!, vision_paragraph_2: e.target.value })}
                    className="text-lg text-gray-600 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                    placeholder="Paragraph 2"
                  />
                </>
              ) : (
                <>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-sm mb-4 self-start">
                    {displayContent.vision_eyebrow}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    {displayContent.vision_title}
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed mb-4">
                    {displayContent.vision_paragraph_1}
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {displayContent.vision_paragraph_2}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
