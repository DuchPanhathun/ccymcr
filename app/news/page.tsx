"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from '@supabase/ssr';
import Image from "next/image";
import { useSiteLanguage } from "@/lib/useSiteLanguage";
import EditableHero from "@/components/EditableHero";
import EditablePressItems from "@/components/EditablePressItems";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import FadeInSection from "@/components/FadeInSection";

interface Article {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: string;
  link: string;
  image_url?: string;
  author?: string;
  read_time?: string;
  featured?: boolean;
  excerpt?: string;
  category?: string;
  display_order: number;
}

const badgeColorOptions = [
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
  { value: 'primary', label: 'Primary' },
  { value: 'orange', label: 'Orange' },
  { value: 'red', label: 'Red' },
  { value: 'purple', label: 'Purple' },
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [articles, setArticles] = useState<Article[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const language = useSiteLanguage();
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // fetchArticles and checkAuth are stable enough for this effect; avoid reporting missing deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchArticles();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchArticles = async () => {
    const response = await fetch('/api/news');
    if (response.ok) {
      const data = await response.json();
      setArticles(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingArticle(null);
    setIsAdding(false);
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
  };

  const handleAddNew = () => {
    const newArticle: Article = {
      id: 'new',
      title: '',
      description: '',
      badge: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      badge_color: 'blue',
      link: '/news/',
      image_url: '',
      author: 'CCYMCR Team',
      read_time: '5 min read',
      featured: false,
      excerpt: '',
      category: 'news',
      display_order: articles.length + 1,
    };
    setEditingArticle(newArticle);
    setIsAdding(true);
  };

  const handleSaveArticle = async () => {
    if (!editingArticle) return;

    setIsSaving(true);
    try {
      if (isAdding) {
        const response = await fetch('/api/news', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingArticle),
        });

        if (response.ok) {
          const newArticle = await response.json();
          setArticles([...articles, newArticle]);
          setIsAdding(false);
        } else {
          alert('Failed to add article');
        }
      } else {
        const response = await fetch('/api/news', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingArticle),
        });

        if (response.ok) {
          const updatedArticle = await response.json();
          setArticles(articles.map((a) => (a.id === updatedArticle.id ? updatedArticle : a)));
        } else {
          alert('Failed to update article');
        }
      }
      setEditingArticle(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save article');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await fetch(`/api/news?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setArticles(articles.filter((a) => a.id !== id));
      } else {
        alert('Failed to delete article');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete article');
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!editingArticle) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `news-articles/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditingArticle({ ...editingArticle, image_url: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const filteredArticles = activeCategory === "all" ? articles : articles.filter((a) => a.category === activeCategory);
  const featuredArticles = activeCategory === "all" 
    ? articles.filter((a) => a.featured)
    : articles.filter((a) => a.featured && a.category === activeCategory);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  // Prevent hydration errors by not rendering until client-side
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <>
        <EditableHero
          variant="centered"
          page="news"
        />
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center py-20">
              <p className="text-gray-500">Loading articles...</p>
            </div>
          </div>
        </section>
      </>
    );
  }

  const isKm = language === "km";
  const categories = [
    { id: "all", label: isKm ? "ទាំងអស់រឿងរ៉ាវ" : "All Stories" },
    { id: "news", label: isKm ? "ព័ត៌មាន" : "News" },
    { id: "case-study", label: isKm ? "រឿងរ៉ាវសាកល្បង" : "Case Studies" },
    { id: "success-story", label: isKm ? "រឿងរ៉ាវជោគជ័យ" : "Success Stories" },
    { id: "press", label: isKm ? "ព័ត៌មានចូលរួម" : "Press Releases" },
  ];

  return (
    <>
      <FadeInSection>
      <EditableHero
        variant="centered"
        page="news"
      />
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-white relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Articles"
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
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                  activeCategory === category.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <SectionHeading eyebrow="Featured Stories" title="Latest Impact Highlights" />

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {featuredArticles.map((article) => (
              <div key={article.id} className="relative">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      onClick={() => handleEditArticle(article)}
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
                      onClick={() => handleDeleteArticle(article.id)}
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
                <Link
                  href={article.link}
                  className="group block bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                >
                  <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-primary/20 to-secondary-green/20">
                    {article.image_url ? (
                      <Image
                        src={article.image_url}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs uppercase">
                        {article.category?.replace("-", " ")}
                      </span>
                      <span className="text-sm text-gray-500">{article.badge}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt || article.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.author}</span>
                      <span>{article.read_time}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {isEditing && (
            <div className="flex justify-center mb-12">
              <button
                onClick={handleAddNew}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold shadow-lg"
              >
                + Add New Article
              </button>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <div key={article.id} className="relative">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      onClick={() => handleEditArticle(article)}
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
                      onClick={() => handleDeleteArticle(article.id)}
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
                <Link
                  href={article.link}
                  className="group block bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                >
                  <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-secondary-blue/20 to-primary/20">
                    {article.image_url ? (
                      <Image
                        src={article.image_url}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-semibold text-xs uppercase">
                        {article.category?.replace("-", " ")}
                      </span>
                      <span className="text-sm text-gray-500">{article.badge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{article.excerpt || article.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.author}</span>
                      <span>{article.read_time}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {editingArticle && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-6">
                {isAdding ? 'Add New Article' : 'Edit Article'}
              </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={editingArticle.title}
                  onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Article Title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Excerpt (Short Description)</label>
                <textarea
                  value={editingArticle.excerpt || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="Short preview text..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Full Description</label>
                <textarea
                  value={editingArticle.description}
                  onChange={(e) => setEditingArticle({ ...editingArticle, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={4}
                  placeholder="Full article description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select
                    value={editingArticle.category || 'news'}
                    onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  >
                    {categories
                      .filter((c) => c.id !== "all")
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Badge Color</label>
                  <select
                    value={editingArticle.badge_color}
                    onChange={(e) => setEditingArticle({ ...editingArticle, badge_color: e.target.value })}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Author</label>
                  <input
                    type="text"
                    value={editingArticle.author || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, author: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Author Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Read Time</label>
                  <input
                    type="text"
                    value={editingArticle.read_time || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, read_time: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., 5 min read"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Date Badge</label>
                <input
                  type="text"
                  value={editingArticle.badge}
                  onChange={(e) => setEditingArticle({ ...editingArticle, badge: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., March 15, 2026"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Link</label>
                <input
                  type="text"
                  value={editingArticle.link}
                  onChange={(e) => setEditingArticle({ ...editingArticle, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="/news/..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Article Image</label>
                {editingArticle.image_url && (
                  <div className="mb-3 relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={editingArticle.image_url}
                      alt="Article preview"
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
                    value={editingArticle.image_url || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, image_url: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                    placeholder="Or paste image URL"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingArticle.featured || false}
                    onChange={(e) => setEditingArticle({ ...editingArticle, featured: e.target.checked })}
                    className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm font-semibold">Featured Article</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingArticle(null);
                  setIsAdding(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveArticle}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingArticle.title}
              >
                {isSaving ? 'Saving...' : isAdding ? 'Add Article' : 'Save Changes'}
              </button>
            </div>
          </div>
          </div>
        </div>
      )}
      </FadeInSection>
{/* 
      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Subscribe to Our Newsletter</h2>
            <p className="text-lg text-gray-600 mb-8">
              Get monthly updates on our programs, impact stories, and opportunities to get involved.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4">We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>
      </FadeInSection> */}

      <FadeInSection>
      <EditablePressItems />
      </FadeInSection>
    </>
  );
}
