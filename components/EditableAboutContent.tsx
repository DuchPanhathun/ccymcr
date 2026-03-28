'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';

interface AboutContent {
  id: string;
  story_eyebrow: string;
  story_title: string;
  story_paragraph_1: string;
  story_paragraph_2: string;
  story_paragraph_3: string;
  story_image?: string;
  approach_title: string;
  approach_description: string;
  values_title: string;
  values_description: string;
  impact_title: string;
  impact_description: string;
}

export default function EditableAboutContent() {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<AboutContent | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchAboutContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchAboutContent = async () => {
    const response = await fetch('/api/about');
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
      const response = await fetch('/api/about', {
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `about-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditForm({ ...editForm!, story_image: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  if (!content) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayContent = isEditing ? editForm! : content;

  return (
    <section id="our-story" className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit About Section"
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
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            {isEditing ? (
              <>
                <div className="mb-4">
                  <input
                    type="text"
                    value={displayContent.story_eyebrow}
                    onChange={(e) => setEditForm({ ...editForm!, story_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-2"
                    placeholder="Eyebrow text"
                  />
                  <input
                    type="text"
                    value={displayContent.story_title}
                    onChange={(e) => setEditForm({ ...editForm!, story_title: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-primary rounded-lg text-xl font-bold"
                    placeholder="Title"
                  />
                </div>
                <textarea
                  value={displayContent.story_paragraph_1}
                  onChange={(e) => setEditForm({ ...editForm!, story_paragraph_1: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 resize-none"
                  rows={3}
                  placeholder="Paragraph 1"
                />
                <textarea
                  value={displayContent.story_paragraph_2}
                  onChange={(e) => setEditForm({ ...editForm!, story_paragraph_2: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 resize-none"
                  rows={3}
                  placeholder="Paragraph 2"
                />
                <textarea
                  value={displayContent.story_paragraph_3}
                  onChange={(e) => setEditForm({ ...editForm!, story_paragraph_3: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                  rows={3}
                  placeholder="Paragraph 3"
                />
              </>
            ) : (
              <>
                <SectionHeading 
                  align="left" 
                  eyebrow={displayContent.story_eyebrow} 
                  title={displayContent.story_title} 
                />
                <p className="text-gray-600 leading-relaxed mb-4">
                  {displayContent.story_paragraph_1}
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {displayContent.story_paragraph_2}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {displayContent.story_paragraph_3}
                </p>
              </>
            )}
          </div>
          {isEditing ? (
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl bg-gray-100 shadow-xl overflow-hidden relative">
                {displayContent.story_image ? (
                  <img
                    src={displayContent.story_image}
                    alt="Our Story"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary-green/20">
                    <p className="text-gray-500">No image</p>
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={displayContent.story_image || ''}
                    onChange={(e) => setEditForm({ ...editForm!, story_image: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <div className="flex items-center justify-center">
                    <span className="text-sm text-gray-500">or</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploadingImage}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                  />
                  {isUploadingImage && (
                    <p className="text-sm text-gray-500 mt-2">Uploading...</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden">
              {displayContent.story_image ? (
                <img
                  src={displayContent.story_image}
                  alt="Our Story"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary-green/20" />
              )}
            </div>
          )}
        </div>

        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">About Us</h2>
          <div className="w-20 h-1 bg-primary mb-6 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={displayContent.approach_title}
                  onChange={(e) => setEditForm({ ...editForm!, approach_title: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-3 text-xl font-bold"
                  placeholder="Title"
                />
                <textarea
                  value={displayContent.approach_description}
                  onChange={(e) => setEditForm({ ...editForm!, approach_description: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                  rows={3}
                  placeholder="Description"
                />
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{displayContent.approach_title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {displayContent.approach_description}
                </p>
              </>
            )}
          </div>

          <div className="p-8 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={displayContent.values_title}
                  onChange={(e) => setEditForm({ ...editForm!, values_title: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-3 text-xl font-bold"
                  placeholder="Title"
                />
                <textarea
                  value={displayContent.values_description}
                  onChange={(e) => setEditForm({ ...editForm!, values_description: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                  rows={3}
                  placeholder="Description"
                />
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{displayContent.values_title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {displayContent.values_description}
                </p>
              </>
            )}
          </div>

          <div className="p-8 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={displayContent.impact_title}
                  onChange={(e) => setEditForm({ ...editForm!, impact_title: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-3 text-xl font-bold"
                  placeholder="Title"
                />
                <textarea
                  value={displayContent.impact_description}
                  onChange={(e) => setEditForm({ ...editForm!, impact_description: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                  rows={3}
                  placeholder="Description"
                />
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{displayContent.impact_title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {displayContent.impact_description}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
