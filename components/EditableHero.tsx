'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Link from 'next/link';

interface HeroContent {
  id: string;
  title: string;
  subtitle: string;
  primary_cta_text?: string;
  primary_cta_href?: string;
  secondary_cta_text?: string;
  secondary_cta_href?: string;
  background_image?: string;
}

interface EditableHeroProps {
  variant?: 'default' | 'centered' | 'split';
  page?: string;
}

export default function EditableHero({ variant = 'default', page = 'home' }: EditableHeroProps) {
  const [content, setContent] = useState<HeroContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<HeroContent | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchHeroContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchHeroContent = async () => {
    const response = await fetch(`/api/hero?page=${page}`);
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
      const response = await fetch('/api/hero', {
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

  if (variant === 'centered') {
    return (
      <section 
        className="relative bg-gradient-to-br from-primary/10 to-secondary-green/10 overflow-hidden"
        style={
          displayContent.background_image
            ? {
                backgroundImage: `linear-gradient(rgba(15, 161, 76, 0.85), rgba(2, 129, 33, 0.85)), url(${displayContent.background_image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="relative group">
          {isAuthenticated && !isEditing && (
            <button
              onClick={handleEdit}
              className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
              title="Edit Hero Section"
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

          <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
            {isEditing ? (
              <>
                <textarea
                  value={displayContent.title}
                  onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                  className="w-full text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight border-2 border-primary rounded-lg p-3 resize-none"
                  rows={2}
                />
                <textarea
                  value={displayContent.subtitle}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                  className="w-full text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                  rows={3}
                />
                {(displayContent.primary_cta_text || displayContent.secondary_cta_text) && (
                  <div className="space-y-3 mb-8 max-w-3xl mx-auto">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Primary button text"
                        value={displayContent.primary_cta_text || ''}
                        onChange={(e) => setEditForm({ ...editForm!, primary_cta_text: e.target.value })}
                        className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Primary button link"
                        value={displayContent.primary_cta_href || ''}
                        onChange={(e) => setEditForm({ ...editForm!, primary_cta_href: e.target.value })}
                        className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                      />
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Secondary button text"
                        value={displayContent.secondary_cta_text || ''}
                        onChange={(e) => setEditForm({ ...editForm!, secondary_cta_text: e.target.value })}
                        className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Secondary button link"
                        value={displayContent.secondary_cta_href || ''}
                        onChange={(e) => setEditForm({ ...editForm!, secondary_cta_href: e.target.value })}
                        className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                      />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <h1
                  className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 ${
                    displayContent.background_image ? "text-white" : "text-gray-900"
                  }`}
                >
                  {displayContent.title}
                </h1>
                <p
                  className={`text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed ${
                    displayContent.background_image ? "text-white/95" : "text-gray-600"
                  }`}
                >
                  {displayContent.subtitle}
                </p>
                {(displayContent.primary_cta_text || displayContent.secondary_cta_text) && (
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    {displayContent.primary_cta_text && displayContent.primary_cta_href && (
                      <Link
                        href={displayContent.primary_cta_href}
                        className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      >
                        {displayContent.primary_cta_text}
                      </Link>
                    )}
                    {displayContent.secondary_cta_text && displayContent.secondary_cta_href && (
                      <Link
                        href={displayContent.secondary_cta_href}
                        className={`inline-block px-8 py-3.5 rounded-lg border-2 font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                          displayContent.background_image
                            ? "border-white text-white hover:bg-white hover:text-primary"
                            : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                        }`}
                      >
                        {displayContent.secondary_cta_text}
                      </Link>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Hero Section"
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

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 max-w-xl">
          {isEditing ? (
            <>
              <textarea
                value={displayContent.title}
                onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                className="w-full text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight border-2 border-primary rounded-lg p-3 resize-none"
                rows={2}
              />
              <textarea
                value={displayContent.subtitle}
                onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                className="w-full text-lg text-gray-600 mb-8 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                rows={3}
              />
              <div className="space-y-3 mb-8">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Primary button text"
                    value={displayContent.primary_cta_text || ''}
                    onChange={(e) => setEditForm({ ...editForm!, primary_cta_text: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Primary button link"
                    value={displayContent.primary_cta_href || ''}
                    onChange={(e) => setEditForm({ ...editForm!, primary_cta_href: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Secondary button text"
                    value={displayContent.secondary_cta_text || ''}
                    onChange={(e) => setEditForm({ ...editForm!, secondary_cta_text: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Secondary button link"
                    value={displayContent.secondary_cta_href || ''}
                    onChange={(e) => setEditForm({ ...editForm!, secondary_cta_href: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                {displayContent.title}
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">{displayContent.subtitle}</p>
            </>
          )}

          {!isEditing && (
            <div className="flex flex-col sm:flex-row gap-4">
              {displayContent.primary_cta_text && displayContent.primary_cta_href && (
                <Link
                  href={displayContent.primary_cta_href}
                  className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
                >
                  {displayContent.primary_cta_text}
                </Link>
              )}
              {displayContent.secondary_cta_text && displayContent.secondary_cta_href && (
                <Link
                  href={displayContent.secondary_cta_href}
                  className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
                >
                  {displayContent.secondary_cta_text}
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="w-full aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-2xl" />
        </div>
      </div>
    </section>
  );
}
