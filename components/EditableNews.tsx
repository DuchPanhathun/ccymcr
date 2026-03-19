'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Card from './Card';
import SectionHeading from './SectionHeading';
import Link from 'next/link';

interface NewsStory {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: "primary" | "orange" | "blue" | "red" | "green";
  link: string;
  image_url?: string;
  display_order: number;
}

const badgeColorOptions = [
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
  { value: 'primary', label: 'Primary' },
  { value: 'orange', label: 'Orange' },
  { value: 'red', label: 'Red' },
];

export default function EditableNews() {
  const [stories, setStories] = useState<NewsStory[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingStory, setEditingStory] = useState<NewsStory | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // fetchStories and checkAuth are stable enough for this effect; avoid reporting missing deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchStories();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchStories = async () => {
    const response = await fetch('/api/news');
    if (response.ok) {
      const data = await response.json();
      setStories(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingStory(null);
    setIsAdding(false);
  };

  const handleEditStory = (story: NewsStory) => {
    setEditingStory(story);
  };

  const handleAddNew = () => {
    const newStory: NewsStory = {
      id: 'new',
      title: '',
      description: '',
      badge: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      badge_color: 'blue',
      link: '/news/',
      image_url: '',
      display_order: stories.length + 1,
    };
    setEditingStory(newStory);
    setIsAdding(true);
  };

  const handleSaveStory = async () => {
    if (!editingStory) return;

    setIsSaving(true);
    try {
      if (isAdding) {
        const response = await fetch('/api/news', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingStory),
        });

        if (response.ok) {
          const newStory = await response.json();
          setStories([...stories, newStory]);
          setIsAdding(false);
        } else {
          alert('Failed to add story');
        }
      } else {
        const response = await fetch('/api/news', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingStory),
        });

        if (response.ok) {
          const updatedStory = await response.json();
          setStories(stories.map((s) => (s.id === updatedStory.id ? updatedStory : s)));
        } else {
          alert('Failed to update story');
        }
      }
      setEditingStory(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save story');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteStory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this story?')) return;

    try {
      const response = await fetch(`/api/news?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setStories(stories.filter((s) => s.id !== id));
      } else {
        alert('Failed to delete story');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete story');
    }
  };

  return (
    <section className="py-20 bg-gray-50 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit News Stories"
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
        <SectionHeading 
          eyebrow="Latest News" 
          title="Stories of Impact" 
          subtitle="Read about the lives we're transforming." 
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div key={story.id} className="relative">
              {isEditing && (
                <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                  <button
                    onClick={() => handleEditStory(story)}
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
                    onClick={() => handleDeleteStory(story.id)}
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
              <Card
                title={story.title}
                description={story.description}
                badge={story.badge}
                badgeColor={story.badge_color}
                link={story.link}
              />
            </div>
          ))}

          {isEditing && (
            <button
              onClick={handleAddNew}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary hover:bg-white transition-all flex flex-col items-center justify-center min-h-[250px]"
            >
              <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-gray-600 font-semibold">Add New Story</span>
            </button>
          )}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/news"
            className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            Read All Stories
          </Link>
        </div>
      </div>

      {editingStory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-2xl font-bold mb-6">
              {isAdding ? 'Add New Story' : 'Edit Story'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={editingStory.title}
                  onChange={(e) => setEditingStory({ ...editingStory, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Story Title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  value={editingStory.description}
                  onChange={(e) => setEditingStory({ ...editingStory, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={4}
                  placeholder="Story Description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Badge (Date)</label>
                  <input
                    type="text"
                    value={editingStory.badge}
                    onChange={(e) => setEditingStory({ ...editingStory, badge: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., March 15, 2026"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Badge Color</label>
                  <select
                    value={editingStory.badge_color}
                    onChange={(e) => setEditingStory({ ...editingStory, badge_color: e.target.value as NewsStory['badge_color'] })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  >
                    {badgeColorOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Link</label>
                <input
                  type="text"
                  value={editingStory.link}
                  onChange={(e) => setEditingStory({ ...editingStory, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="/news/..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Image URL (Optional)</label>
                <input
                  type="text"
                  value={editingStory.image_url || ''}
                  onChange={(e) => setEditingStory({ ...editingStory, image_url: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingStory(null);
                  setIsAdding(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStory}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingStory.title || !editingStory.description}
              >
                {isSaving ? 'Saving...' : isAdding ? 'Add Story' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
