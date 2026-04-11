'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Link from 'next/link';
import Image from 'next/image';

interface HeroContent {
  id: string;
  title: string;
  subtitle: string;
  title_km?: string;
  subtitle_km?: string;
  primary_cta_text?: string;
  primary_cta_href?: string;
  primary_cta_text_km?: string;
  secondary_cta_text?: string;
  secondary_cta_href?: string;
  secondary_cta_text_km?: string;
  background_image?: string;
  background_images?: string[];
  hero_image?: string;
  hero_images?: string[];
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
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentHeroImageIndex, setCurrentHeroImageIndex] = useState(0);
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

  useEffect(() => {
    fetchHeroContent();
    checkAuth();

    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };
    
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  useEffect(() => {
    const displayContent = isEditing ? editForm : content;
    const backgroundImages = displayContent?.background_images;
    
    if (!backgroundImages || backgroundImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [content, editForm, isEditing]);

  useEffect(() => {
    const displayContent = isEditing ? editForm : content;
    const heroImages = displayContent?.hero_images;
    
    if (!heroImages || heroImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [content, editForm, isEditing]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchHeroContent = async () => {
    const response = await fetch(`/api/hero?page=${page}`);
    if (response.ok) {
      const data = await response.json();
      const normalizedData = {
        ...data,
        background_images: data.background_images || [],
        hero_images: data.hero_images || []
      };
      setContent(normalizedData);
      setEditForm(normalizedData);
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `hero-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditForm({ ...editForm!, hero_image: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleBackgroundImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `hero-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      const currentImages = editForm?.background_images || [];
      setEditForm({ 
        ...editForm!, 
        background_images: [...currentImages, data.publicUrl] 
      });
    } catch (error) {
      console.error('Error uploading background image:', error);
      alert('Failed to upload background image');
    } finally {
      setIsUploadingImage(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleAddBackgroundImageUrl = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      const currentImages = editForm?.background_images || [];
      setEditForm({ 
        ...editForm!, 
        background_images: [...currentImages, url] 
      });
    }
  };

  const handleRemoveBackgroundImage = (index: number) => {
    const currentImages = editForm?.background_images || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    setEditForm({ 
      ...editForm!, 
      background_images: newImages 
    });
  };

  const handleReorderBackgroundImages = (fromIndex: number, toIndex: number) => {
    const currentImages = [...(editForm?.background_images || [])];
    const [removed] = currentImages.splice(fromIndex, 1);
    currentImages.splice(toIndex, 0, removed);
    setEditForm({ 
      ...editForm!, 
      background_images: currentImages 
    });
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `hero-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      const currentImages = editForm?.hero_images || [];
      setEditForm({ 
        ...editForm!, 
        hero_images: [...currentImages, data.publicUrl] 
      });
    } catch (error) {
      console.error('Error uploading hero image:', error);
      alert('Failed to upload hero image');
    } finally {
      setIsUploadingImage(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleAddHeroImageUrl = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      const currentImages = editForm?.hero_images || [];
      setEditForm({ 
        ...editForm!, 
        hero_images: [...currentImages, url] 
      });
    }
  };

  const handleRemoveHeroImage = (index: number) => {
    const currentImages = editForm?.hero_images || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    setEditForm({ 
      ...editForm!, 
      hero_images: newImages 
    });
  };

  const handleReorderHeroImages = (fromIndex: number, toIndex: number) => {
    const currentImages = [...(editForm?.hero_images || [])];
    const [removed] = currentImages.splice(fromIndex, 1);
    currentImages.splice(toIndex, 0, removed);
    setEditForm({ 
      ...editForm!, 
      hero_images: currentImages 
    });
  };

  if (!content) {
    if (variant === 'centered') {
      return (
        <section className="relative from-primary/10  overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
            <div className="h-12 bg-gray-200 rounded-lg mb-6 animate-pulse mx-auto max-w-3xl" />
            <div className="h-6 bg-gray-200 rounded-lg mb-4 animate-pulse mx-auto max-w-2xl" />
            <div className="h-6 bg-gray-200 rounded-lg w-3/4 mb-10 animate-pulse mx-auto max-w-2xl" />
            <div className="flex gap-4 justify-center">
              <div className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
              <div className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="flex-1 max-w-xl">
            <div className="h-12 bg-gray-200 rounded-lg mb-6 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded-lg mb-4 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded-lg w-3/4 mb-8 animate-pulse" />
            <div className="flex gap-4">
              <div className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
              <div className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
            </div>
          </div>
          <div className="flex-1">
            <div className="w-full aspect-[4/3] rounded-2xl bg-gray-200 shadow-2xl animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  const displayContent = isEditing ? editForm! : content;

  if (variant === 'centered') {
    const backgroundImages = displayContent?.background_images;
    const hasMultipleImages = backgroundImages && backgroundImages.length > 0;
    
    return (
      <section 
        className="relative bg-gradient-to-br from-primary/10 to-secondary-green/10 overflow-hidden min-h-[70vh] flex items-center"
      >
        {hasMultipleImages && (
          <div className="absolute inset-0 z-0">
            {backgroundImages.map((img, index) => (
              <div
                key={img}
                className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                style={{
                  opacity: currentImageIndex === index ? 1 : 0,
                }}
              >
                <img
                  src={img}
                  alt={`Background ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0" />
              </div>
            ))}
          </div>
        )}
        {!hasMultipleImages && displayContent?.background_image && (
          <div className="absolute inset-0 z-0">
            <img
              src={displayContent.background_image}
              alt="Background"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0" />
          </div>
        )}
        <div className="relative group w-full z-10">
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
                <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">🇺🇸 English Content</h3>
                  <textarea
                    value={displayContent.title}
                    onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                    placeholder="Title (English)"
                    className="w-full text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight border-2 border-primary rounded-lg p-3 resize-none"
                    rows={2}
                  />
                  <textarea
                    value={displayContent.subtitle}
                    onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                    placeholder="Subtitle (English)"
                    className="w-full text-lg md:text-xl mb-4 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                  />
                  {(displayContent.primary_cta_text || displayContent.secondary_cta_text) && (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Primary button text (English)"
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
                          placeholder="Secondary button text (English)"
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
                </div>

                <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">🇰🇭 Khmer Content</h3>
                  <textarea
                    value={displayContent.title_km || ''}
                    onChange={(e) => setEditForm({ ...editForm!, title_km: e.target.value })}
                    placeholder="ចំណងជើង (ភាសាខ្មែរ)"
                    className="w-full text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight border-2 border-primary rounded-lg p-3 resize-none"
                    rows={2}
                  />
                  <textarea
                    value={displayContent.subtitle_km || ''}
                    onChange={(e) => setEditForm({ ...editForm!, subtitle_km: e.target.value })}
                    placeholder="ចំណងជើងរង (ភាសាខ្មែរ)"
                    className="w-full text-lg md:text-xl mb-4 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                    rows={3}
                  />
                  {(displayContent.primary_cta_text || displayContent.secondary_cta_text) && (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="ប៊ូតុងសំខាន់ (ភាសាខ្មែរ)"
                          value={displayContent.primary_cta_text_km || ''}
                          onChange={(e) => setEditForm({ ...editForm!, primary_cta_text_km: e.target.value })}
                          className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="ប៊ូតុងរង (ភាសាខ្មែរ)"
                          value={displayContent.secondary_cta_text_km || ''}
                          onChange={(e) => setEditForm({ ...editForm!, secondary_cta_text_km: e.target.value })}
                          className="flex-1 px-3 py-2 border-2 border-primary rounded-lg"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Background Images Carousel</h3>
                  
                  {displayContent.background_images && displayContent.background_images.length > 0 && (
                    <div className="mb-4 space-y-3">
                      <p className="text-sm text-gray-600">
                        {displayContent.background_images.length} image(s) - Auto-rotates every 5 seconds
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {displayContent.background_images.map((img, index) => (
                          <div key={index} className="relative group">
                            <div className="relative w-full h-24 rounded-lg overflow-hidden border-2 border-gray-300">
                              <img
                                src={img}
                                alt={`Background ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <button
                                  onClick={() => handleRemoveBackgroundImage(index)}
                                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                                  title="Remove"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                                {index > 0 && (
                                  <button
                                    onClick={() => handleReorderBackgroundImages(index, index - 1)}
                                    className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                    title="Move left"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                  </button>
                                )}
                                {index < (displayContent.background_images?.length || 0) - 1 && (
                                  <button
                                    onClick={() => handleReorderBackgroundImages(index, index + 1)}
                                    className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                    title="Move right"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-center mt-1 text-gray-600">Image {index + 1}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddBackgroundImageUrl}
                        className="flex-1 px-4 py-3 bg-white border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all font-semibold"
                      >
                        + Add Image URL
                      </button>
                      <label className="flex-1 cursor-pointer">
                        <div className="px-4 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold text-center">
                          {isUploadingImage ? 'Uploading...' : '+ Upload Image'}
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBackgroundImageUpload}
                          disabled={isUploadingImage}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {displayContent.background_images && displayContent.background_images.length === 0 && (
                      <p className="text-sm text-gray-500 text-center">
                        Add multiple images to create an auto-rotating background carousel
                      </p>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <>
                <h1
                  className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 ${
                    (displayContent.background_images && displayContent.background_images.length > 0) || displayContent.background_image ? "text-white" : "text-gray-900"
                  }`}
                >
                  {language === "km" && displayContent.title_km ? displayContent.title_km : displayContent.title}
                </h1>
                <p
                  className={`text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed ${
                    (displayContent.background_images && displayContent.background_images.length > 0) || displayContent.background_image ? "text-white/95" : "text-gray-600"
                  }`}
                >
                  {language === "km" && displayContent.subtitle_km ? displayContent.subtitle_km : displayContent.subtitle}
                </p>
                {(displayContent.primary_cta_text || displayContent.secondary_cta_text) && (
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    {displayContent.primary_cta_text && displayContent.primary_cta_href && (
                      <Link
                        href={displayContent.primary_cta_href}
                        className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      >
                        {language === "km" && displayContent.primary_cta_text_km ? displayContent.primary_cta_text_km : displayContent.primary_cta_text}
                      </Link>
                    )}
                    {displayContent.secondary_cta_text && displayContent.secondary_cta_href && (
                      <Link
                        href={displayContent.secondary_cta_href}
                        className={`inline-block px-8 py-3.5 rounded-lg border-2 font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                          (displayContent.background_images && displayContent.background_images.length > 0) || displayContent.background_image
                            ? "border-white text-white hover:bg-white hover:text-primary"
                            : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                        }`}
                      >
                        {language === "km" && displayContent.secondary_cta_text_km ? displayContent.secondary_cta_text_km : displayContent.secondary_cta_text}
                      </Link>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
          {!isEditing && displayContent.background_images && displayContent.background_images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
              {displayContent.background_images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    currentImageIndex === index
                      ? 'bg-white w-8 shadow-lg'
                      : 'bg-white/50 hover:bg-white/75 w-3'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          )}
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

      <div className="mx-auto max-w-7xl px-6 py-6 md:py-24 flex flex-col-reverse md:flex-row items-center gap-6 md:gap-12">
        <div className="flex-1 max-w-xl">
          {isEditing ? (
            <>
              <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4 mb-4">
                <h3 className="text-md font-semibold text-gray-900 mb-3">🇺🇸 English Content</h3>
                <textarea
                  value={displayContent.title}
                  onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                  placeholder="Title (English)"
                  className="w-full text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 leading-tight tracking-tight border-2 border-primary rounded-lg p-3 resize-none"
                  rows={2}
                />
                <textarea
                  value={displayContent.subtitle}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                  placeholder="Subtitle (English)"
                  className="w-full text-lg text-gray-600 mb-3 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                  rows={3}
                />
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Primary button text (English)"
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
                      placeholder="Secondary button text (English)"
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
              </div>

              <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
                <h3 className="text-md font-semibold text-gray-900 mb-3">🇰🇭 Khmer Content</h3>
                <textarea
                  value={displayContent.title_km || ''}
                  onChange={(e) => setEditForm({ ...editForm!, title_km: e.target.value })}
                  placeholder="ចំណងជើង (ភាសាខ្មែរ)"
                  className="w-full text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 leading-tight tracking-tight border-2 border-primary rounded-lg p-3 resize-none"
                  rows={2}
                />
                <textarea
                  value={displayContent.subtitle_km || ''}
                  onChange={(e) => setEditForm({ ...editForm!, subtitle_km: e.target.value })}
                  placeholder="ចំណងជើងរង (ភាសាខ្មែរ)"
                  className="w-full text-lg text-gray-600 mb-3 leading-relaxed border-2 border-primary rounded-lg p-3 resize-none"
                  rows={3}
                />
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="ប៊ូតុងសំខាន់ (ភាសាខ្មែរ)"
                    value={displayContent.primary_cta_text_km || ''}
                    onChange={(e) => setEditForm({ ...editForm!, primary_cta_text_km: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-primary rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="ប៊ូតុងរង (ភាសាខ្មែរ)"
                    value={displayContent.secondary_cta_text_km || ''}
                    onChange={(e) => setEditForm({ ...editForm!, secondary_cta_text_km: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-primary rounded-lg"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                {language === "km" && displayContent.title_km ? displayContent.title_km : displayContent.title}
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {language === "km" && displayContent.subtitle_km ? displayContent.subtitle_km : displayContent.subtitle}
              </p>
            </>
          )}

          {!isEditing && (
            <div className="flex flex-col sm:flex-row gap-4">
              {displayContent.primary_cta_text && displayContent.primary_cta_href && (
                <Link
                  href={displayContent.primary_cta_href}
                  className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
                >
                  {language === "km" && displayContent.primary_cta_text_km ? displayContent.primary_cta_text_km : displayContent.primary_cta_text}
                </Link>
              )}
              {displayContent.secondary_cta_text && displayContent.secondary_cta_href && (
                <Link
                  href={displayContent.secondary_cta_href}
                  className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
                >
                  {language === "km" && displayContent.secondary_cta_text_km ? displayContent.secondary_cta_text_km : displayContent.secondary_cta_text}
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="flex-1 relative w-full">
          {isEditing ? (
            <div className="space-y-4">
              <div className="w-full aspect-[4/3] rounded-2xl bg-gray-100 shadow-2xl overflow-hidden relative">
                {displayContent.hero_images && displayContent.hero_images.length > 0 ? (
                  <img
                    src={displayContent.hero_images[0]}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                ) : displayContent.hero_image ? (
                  <img
                    src={displayContent.hero_image}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary-green/20">
                    <p className="text-gray-500">No image</p>
                  </div>
                )}
              </div>

              <div className="bg-white border-2 border-gray-300 rounded-xl p-4">
                <h3 className="text-md font-semibold text-gray-900 mb-4">Hero Images Carousel</h3>
                
                {displayContent.hero_images && displayContent.hero_images.length > 0 && (
                  <div className="mb-4 space-y-3">
                    <p className="text-sm text-gray-600">
                      {displayContent.hero_images.length} image(s) - Auto-rotates every 5 seconds
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {displayContent.hero_images.map((img, index) => (
                        <div key={index} className="relative group">
                          <div className="relative w-full h-24 rounded-lg overflow-hidden border-2 border-gray-300">
                            <img
                              src={img}
                              alt={`Hero ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleRemoveHeroImage(index)}
                                className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                                title="Remove"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                              {index > 0 && (
                                <button
                                  onClick={() => handleReorderHeroImages(index, index - 1)}
                                  className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                  title="Move left"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                  </svg>
                                </button>
                              )}
                              {index < (displayContent.hero_images?.length || 0) - 1 && (
                                <button
                                  onClick={() => handleReorderHeroImages(index, index + 1)}
                                  className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                  title="Move right"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-center mt-1 text-gray-600">Image {index + 1}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddHeroImageUrl}
                      className="flex-1 px-4 py-3 bg-white border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all font-semibold"
                    >
                      + Add Image URL
                    </button>
                    <label className="flex-1 cursor-pointer">
                      <div className="px-4 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold text-center">
                        {isUploadingImage ? 'Uploading...' : '+ Upload Image'}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleHeroImageUpload}
                        disabled={isUploadingImage}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {displayContent.hero_images && displayContent.hero_images.length === 0 && (
                    <p className="text-sm text-gray-500 text-center">
                      Add multiple images to create an auto-rotating hero image carousel
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="w-full aspect-[4/3] rounded-2xl shadow-2xl overflow-hidden relative">
                {displayContent.hero_images && displayContent.hero_images.length > 0 ? (
                  <>
                    {displayContent.hero_images.map((img, index) => (
                      <div
                        key={img}
                        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                        style={{
                          opacity: currentHeroImageIndex === index ? 1 : 0,
                        }}
                      >
                        <img
                          src={img}
                          alt={`Hero ${index + 1}`}
                          className="w-full h-full object-cover"
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </div>
                    ))}
                  </>
                ) : displayContent.hero_image ? (
                  <img
                    src={displayContent.hero_image}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary-green/20" />
                )}
              </div>
              {displayContent.hero_images && displayContent.hero_images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                  {displayContent.hero_images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentHeroImageIndex(index)}
                      className={`h-3 rounded-full transition-all duration-300 ${
                        currentHeroImageIndex === index
                          ? 'bg-primary w-8 shadow-lg'
                          : 'bg-gray-400 hover:bg-primary/75 w-3'
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
