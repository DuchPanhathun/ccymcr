'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { formatInlineNumberedListForDisplay } from '@/lib/formatInlineNumberedList';

interface HomeSummaryContent {
  id: string;
  history_summary: string;
  mission_summary: string;
  vision_summary: string;
  core_values_summary: string;
  history_summary_km?: string;
  mission_summary_km?: string;
  vision_summary_km?: string;
  core_values_summary_km?: string;
  image?: string;
}

export default function EditableHomeSummary() {
  const [content, setContent] = useState<HomeSummaryContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<HomeSummaryContent | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchHomeSummaryContent();
    checkAuth();

    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () =>
      window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchHomeSummaryContent = async () => {
    const response = await fetch('/api/home-summary');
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
      const response = await fetch('/api/home-summary', {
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

  const isKhmer = language === "km";

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `home-summary-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditForm({ ...editForm!, image: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  if (!content) {
    return (
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="aspect-[4/3] rounded-2xl bg-gray-200 animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="h-8 bg-gray-200 rounded-lg mb-4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded-lg mb-3 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded-lg mb-6 animate-pulse" />
              <div className="h-8 bg-gray-200 rounded-lg mb-4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded-lg mb-3 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded-lg mb-6 animate-pulse" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const displayContent = isEditing ? editForm! : content;

  const historyText =
    language === "km" && displayContent.history_summary_km
      ? displayContent.history_summary_km
      : displayContent.history_summary;
  const missionText =
    language === "km" && displayContent.mission_summary_km
      ? displayContent.mission_summary_km
      : displayContent.mission_summary;
  const visionText =
    language === "km" && displayContent.vision_summary_km
      ? displayContent.vision_summary_km
      : displayContent.vision_summary;
  const coreValuesText =
    language === "km" && displayContent.core_values_summary_km
      ? displayContent.core_values_summary_km
      : displayContent.core_values_summary;

  return (
    <section className="bg-gray-50 py-20 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Summary Section"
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
        <div className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {isKhmer ? 'ប្រវត្តិអង្គការ' : 'Our History'}
          </h3>
          <p
            className={`text-gray-600 leading-relaxed whitespace-pre-line ${language === "km" && displayContent.history_summary_km ? "font-khmer" : ""}`}
            lang={language === "km" && displayContent.history_summary_km ? "km" : "en"}
          >
            {historyText}
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-2xl bg-gray-100 shadow-xl overflow-hidden relative">
                  {displayContent.image ? (
                    <img
                      src={displayContent.image}
                      alt="About CCYMCR"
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
                      value={displayContent.image || ''}
                      onChange={(e) => setEditForm({ ...editForm!, image: e.target.value })}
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
                {displayContent.image ? (
                  <img
                    src={displayContent.image}
                    alt="About CCYMCR"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary-green/20" />
                )}
              </div>
            )}
          </div>

          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    History Summary (English)
                  </label>
                  <textarea
                    value={displayContent.history_summary}
                    onChange={(e) => setEditForm({ ...editForm!, history_summary: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    rows={3}
                    placeholder="Brief summary of organizational history"
                  />
                  <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">
                    History Summary (Khmer)
                  </label>
                  <textarea
                    value={displayContent.history_summary_km || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, history_summary_km: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 font-khmer"
                    rows={3}
                    lang="km"
                    placeholder="សង្ខេបប្រវត្តិអង្គការ (ខ្មែរ)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mission Summary (English)
                  </label>
                  <textarea
                    value={displayContent.mission_summary}
                    onChange={(e) => setEditForm({ ...editForm!, mission_summary: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    rows={3}
                    placeholder="Brief summary of mission"
                  />
                  <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">
                    Mission Summary (Khmer)
                  </label>
                  <textarea
                    value={displayContent.mission_summary_km || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, mission_summary_km: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 font-khmer"
                    rows={3}
                    lang="km"
                    placeholder="សង្ខេបបេសកកម្ម (ខ្មែរ)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Vision Summary (English)
                  </label>
                  <textarea
                    value={displayContent.vision_summary}
                    onChange={(e) => setEditForm({ ...editForm!, vision_summary: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    rows={3}
                    placeholder="Brief summary of vision"
                  />
                  <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">
                    Vision Summary (Khmer)
                  </label>
                  <textarea
                    value={displayContent.vision_summary_km || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, vision_summary_km: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 font-khmer"
                    rows={3}
                    lang="km"
                    placeholder="សង្ខេបចក្ខុវិស័យ (ខ្មែរ)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Core Values Summary (English)
                  </label>
                  <textarea
                    value={displayContent.core_values_summary}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, core_values_summary: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    rows={3}
                    placeholder="Brief summary of core values"
                  />
                  <label className="block text-sm font-semibold text-gray-700 mb-2 mt-4">
                    Core Values Summary (Khmer)
                  </label>
                  <textarea
                    value={displayContent.core_values_summary_km || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, core_values_summary_km: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 font-khmer"
                    rows={3}
                    lang="km"
                    placeholder="សង្ខេបតម្លៃស្នូល (ខ្មែរ)"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {isKhmer ? 'ទស្សនវិស័យ' : 'Our Vision'}
                  </h3>
                  <p
                    className={`text-gray-600 leading-relaxed ${language === "km" && displayContent.vision_summary_km ? "font-khmer" : ""}`}
                    lang={language === "km" && displayContent.vision_summary_km ? "km" : "en"}
                  >
                    {visionText}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {isKhmer ? 'បេសកកម្ម' : 'Our Mission'}
                  </h3>
                  <p
                    className={`text-gray-600 leading-relaxed ${language === "km" && displayContent.mission_summary_km ? "font-khmer" : ""}`}
                    lang={language === "km" && displayContent.mission_summary_km ? "km" : "en"}
                  >
                    {missionText}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {isKhmer ? 'គុណតម្លៃ' : 'Our Core Values'}
                  </h3>
                  <p
                    className={`text-gray-600 leading-relaxed whitespace-pre-line ${language === "km" && displayContent.core_values_summary_km ? "font-khmer" : ""}`}
                    lang={language === "km" && displayContent.core_values_summary_km ? "km" : "en"}
                  >
                    {formatInlineNumberedListForDisplay(coreValuesText)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
