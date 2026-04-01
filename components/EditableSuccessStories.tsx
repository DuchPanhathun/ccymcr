'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';
import { useImpactSectionVisibleToPublic } from '@/lib/impactSectionVisibility';
import SectionHeading from './SectionHeading';

interface StoriesHeading {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

interface Story {
  id: string;
  category: string;
  category_color: string;
  title: string;
  person_info: string;
  quote: string;
  description: string;
  image_url: string;
  display_order: number;
  isUploading?: boolean;
}

const getColorClasses = (color: string) => {
  const colors: Record<string, { bg: string; text: string; gradient: string }> = {
    'primary': {
      bg: 'bg-primary/10',
      text: 'text-primary',
      gradient: 'bg-gradient-to-br from-primary/20 to-secondary-green/20'
    },
    'secondary-blue': {
      bg: 'bg-secondary-blue/10',
      text: 'text-secondary-blue',
      gradient: 'bg-gradient-to-br from-secondary-blue/20 to-primary/20'
    },
    'secondary-green': {
      bg: 'bg-secondary-green/10',
      text: 'text-secondary-green',
      gradient: 'bg-gradient-to-br from-secondary-green/20 to-primary/20'
    },
    'secondary-orange': {
      bg: 'bg-secondary-orange/10',
      text: 'text-secondary-orange',
      gradient: 'bg-gradient-to-br from-secondary-orange/20 to-secondary-green/20'
    }
  };
  return colors[color] || colors['primary'];
};

export default function EditableSuccessStories() {
  const [heading, setHeading] = useState<StoriesHeading | null>(null);
  const [stories, setStories] = useState<Story[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editHeading, setEditHeading] = useState<StoriesHeading | null>(null);
  const [editStories, setEditStories] = useState<Story[]>([]);
  const [deletedStoryIds, setDeletedStoryIds] = useState<string[]>([]);
  const impactVisibleToPublic = useImpactSectionVisibleToPublic();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // fetchContent and checkAuth are stable enough for this effect; avoid reporting missing deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchContent = async () => {
    const response = await fetch('/api/success-stories');
    if (response.ok) {
      const data = await response.json();
      const storiesWithDefaults = data.stories.map((story: Story) => ({
        ...story,
        image_url: story.image_url || ''
      }));
      setHeading(data.heading);
      setStories(storiesWithDefaults);
      setEditHeading(data.heading);
      setEditStories(storiesWithDefaults);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditStories(stories);
    setDeletedStoryIds([]);
  };

  const handleSave = async () => {
    if (!editHeading) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/success-stories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: editHeading,
          stories: editStories,
          deletedStoryIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const storiesWithDefaults = data.stories.map((story: Story) => ({
          ...story,
          image_url: story.image_url || ''
        }));
        setHeading(data.heading);
        setStories(storiesWithDefaults);
        setIsEditing(false);
        setDeletedStoryIds([]);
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

  const updateStory = (index: number, field: keyof Story, value: string | number) => {
    const newStories = [...editStories];
    newStories[index] = { ...newStories[index], [field]: value };
    setEditStories(newStories);
  };

  const addNewStory = () => {
    const newStory: Story = {
      id: `new-${Date.now()}`,
      category: 'New Category',
      category_color: 'primary',
      title: 'New Story Title',
      person_info: 'Name, Age, Location',
      quote: 'Enter quote here',
      description: 'Enter description here',
      image_url: '',
      display_order: editStories.length + 1
    };
    setEditStories([...editStories, newStory]);
  };

  const deleteStory = (index: number) => {
    const storyToDelete = editStories[index];
    if (!storyToDelete.id.startsWith('new-')) {
      setDeletedStoryIds([...deletedStoryIds, storyToDelete.id]);
    }
    setEditStories(editStories.filter((_, i) => i !== index));
  };

  const handleImageUpload = async (index: number, file: File) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `success-stories/${fileName}`;

      const newStories = [...editStories];
      newStories[index] = { ...newStories[index], isUploading: true };
      setEditStories(newStories);

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      const updatedStories = [...editStories];
      updatedStories[index] = { 
        ...updatedStories[index], 
        image_url: data.publicUrl,
        isUploading: false 
      };
      setEditStories(updatedStories);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
      
      const newStories = [...editStories];
      newStories[index] = { ...newStories[index], isUploading: false };
      setEditStories(newStories);
    }
  };

  if (!heading || !stories.length) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  if (impactVisibleToPublic === null && !isAuthenticated) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }
  if (impactVisibleToPublic === false && !isAuthenticated) {
    return null;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displayStories = isEditing ? editStories : stories;

  return (
    <section className="py-20 bg-gray-50 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Success Stories"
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
          <div className="mb-12 max-w-3xl mx-auto text-center">
            <input
              type="text"
              value={displayHeading.eyebrow}
              onChange={(e) => setEditHeading({ ...editHeading!, eyebrow: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-center"
              placeholder="Eyebrow"
            />
            <input
              type="text"
              value={displayHeading.title}
              onChange={(e) => setEditHeading({ ...editHeading!, title: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-2xl font-bold text-center"
              placeholder="Title"
            />
            <textarea
              value={displayHeading.subtitle}
              onChange={(e) => setEditHeading({ ...editHeading!, subtitle: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none text-center"
              rows={2}
              placeholder="Subtitle"
            />
          </div>
        ) : (
          <SectionHeading
            eyebrow={displayHeading.eyebrow}
            title={displayHeading.title}
            subtitle={displayHeading.subtitle}
          />
        )}

        <div className="space-y-16">
          {displayStories.map((story, index) => {
            const colors = getColorClasses(story.category_color);
            const isEven = index % 2 === 1;

            return (
              <div key={story.id} className={`grid md:grid-cols-2 gap-12 items-center relative ${isEven ? 'md:flex-row-reverse' : ''}`}>
                {isEditing && (
                  <button
                    onClick={() => deleteStory(index)}
                    className="absolute -top-2 -right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete this story"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}

                {isEven ? (
                  <>
                    <div className="order-2 md:order-1">
                      {isEditing ? (
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={story.category}
                              onChange={(e) => updateStory(index, 'category', e.target.value)}
                              className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                              placeholder="Category"
                            />
                            <select
                              value={story.category_color}
                              onChange={(e) => updateStory(index, 'category_color', e.target.value)}
                              className="px-3 py-2 border-2 border-primary rounded-lg"
                            >
                              <option value="primary">Primary</option>
                              <option value="secondary-blue">Blue</option>
                              <option value="secondary-green">Green</option>
                              <option value="secondary-orange">Orange</option>
                            </select>
                          </div>
                          <input
                            type="text"
                            value={story.title}
                            onChange={(e) => updateStory(index, 'title', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg text-xl font-bold"
                            placeholder="Title"
                          />
                          <input
                            type="text"
                            value={story.person_info}
                            onChange={(e) => updateStory(index, 'person_info', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg font-semibold"
                            placeholder="Person Info (Name, Age, Location)"
                          />
                          <textarea
                            value={story.quote}
                            onChange={(e) => updateStory(index, 'quote', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                            rows={3}
                            placeholder="Quote"
                          />
                          <textarea
                            value={story.description}
                            onChange={(e) => updateStory(index, 'description', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                            rows={3}
                            placeholder="Description"
                          />
                        </div>
                      ) : (
                        <>
                          <span className={`inline-block px-4 py-1.5 rounded-full ${colors.bg} ${colors.text} font-semibold text-sm mb-4`}>
                            {story.category}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{story.title}</h3>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            <strong className="text-gray-900">{story.person_info}</strong> — &ldquo;{story.quote}&rdquo;
                          </p>
                          <p className="text-gray-600 leading-relaxed">{story.description}</p>
                        </>
                      )}
                    </div>
                    <div className={`aspect-[4/3] rounded-2xl ${story.image_url ? '' : colors.gradient} shadow-xl order-1 md:order-2 relative overflow-hidden`}>
                      {isEditing && (
                        <div className="absolute inset-0 z-10 bg-black/50 flex flex-col items-center justify-center gap-3 p-4">
                          <label className="cursor-pointer px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all font-semibold">
                            {story.isUploading ? 'Uploading...' : 'Upload Image'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleImageUpload(index, file);
                              }}
                              disabled={story.isUploading}
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            value={story.image_url || ''}
                            onChange={(e) => updateStory(index, 'image_url', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg text-sm"
                            placeholder="Or paste image URL"
                          />
                        </div>
                      )}
                      {story.image_url ? (
                        <Image
                          src={story.image_url}
                          alt={story.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        !isEditing && <div className={`w-full h-full ${colors.gradient}`} />
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`aspect-[4/3] rounded-2xl ${story.image_url ? '' : colors.gradient} shadow-xl relative overflow-hidden`}>
                      {isEditing && (
                        <div className="absolute inset-0 z-10 bg-black/50 flex flex-col items-center justify-center gap-3 p-4">
                          <label className="cursor-pointer px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all font-semibold">
                            {story.isUploading ? 'Uploading...' : 'Upload Image'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleImageUpload(index, file);
                              }}
                              disabled={story.isUploading}
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            value={story.image_url || ''}
                            onChange={(e) => updateStory(index, 'image_url', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg text-sm"
                            placeholder="Or paste image URL"
                          />
                        </div>
                      )}
                      {story.image_url ? (
                        <Image
                          src={story.image_url}
                          alt={story.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        !isEditing && <div className={`w-full h-full ${colors.gradient}`} />
                      )}
                    </div>
                    <div>
                      {isEditing ? (
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={story.category}
                              onChange={(e) => updateStory(index, 'category', e.target.value)}
                              className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                              placeholder="Category"
                            />
                            <select
                              value={story.category_color}
                              onChange={(e) => updateStory(index, 'category_color', e.target.value)}
                              className="px-3 py-2 border-2 border-primary rounded-lg"
                            >
                              <option value="primary">Primary</option>
                              <option value="secondary-blue">Blue</option>
                              <option value="secondary-green">Green</option>
                              <option value="secondary-orange">Orange</option>
                            </select>
                          </div>
                          <input
                            type="text"
                            value={story.title}
                            onChange={(e) => updateStory(index, 'title', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg text-xl font-bold"
                            placeholder="Title"
                          />
                          <input
                            type="text"
                            value={story.person_info}
                            onChange={(e) => updateStory(index, 'person_info', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg font-semibold"
                            placeholder="Person Info (Name, Age, Location)"
                          />
                          <textarea
                            value={story.quote}
                            onChange={(e) => updateStory(index, 'quote', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                            rows={3}
                            placeholder="Quote"
                          />
                          <textarea
                            value={story.description}
                            onChange={(e) => updateStory(index, 'description', e.target.value)}
                            className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                            rows={3}
                            placeholder="Description"
                          />
                        </div>
                      ) : (
                        <>
                          <span className={`inline-block px-4 py-1.5 rounded-full ${colors.bg} ${colors.text} font-semibold text-sm mb-4`}>
                            {story.category}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{story.title}</h3>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            <strong className="text-gray-900">{story.person_info}</strong> — &ldquo;{story.quote}&rdquo;
                          </p>
                          <p className="text-gray-600 leading-relaxed">{story.description}</p>
                        </>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {isEditing && (
          <div className="mt-12 text-center">
            <button
              onClick={addNewStory}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Story
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
