"use client";

import { useState } from "react";
import EditableUpcomingEvents from "@/components/EditableUpcomingEvents";
import EditablePastEvents from "@/components/EditablePastEvents";
import EditableHostEvent from "@/components/EditableHostEvent";
import EditableGallery from "@/components/EditableGallery";
import EditableVideoStories from "@/components/EditableVideoStories";
import EditablePressItems from "@/components/EditablePressItems";
import SectionHeading from "@/components/SectionHeading";
import ResourcesTransparencyTab from "@/components/ResourcesTransparencyTab";
import Image from "next/image";
import Link from "next/link";
import { createBrowserClient } from '@supabase/ssr';
import { useEffect } from "react";
import { useSiteLanguage } from "@/lib/useSiteLanguage";
import FadeInSection from "@/components/FadeInSection";
import type {
  AnnualReportRow,
  FinancialDocumentRow,
  TransparencyPageContent,
} from "@/lib/resourcesTransparency";

interface NewsCategoryTabItem {
  id: string;
  label_en: string;
  label_km: string;
}

const DEFAULT_NEWS_CATEGORY_TABS: NewsCategoryTabItem[] = [
  { id: "all", label_en: "All Stories", label_km: "ទាំងអស់រឿងរ៉ាវ" },
  { id: "news", label_en: "News", label_km: "ព័ត៌មាន" },
  { id: "case-study", label_en: "Case Studies", label_km: "រឿងរ៉ាវសាកល្បង" },
  { id: "success-story", label_en: "Success Stories", label_km: "រឿងរ៉ាវជោគជ័យ" },
  { id: "press", label_en: "Press Releases", label_km: "ព័ត៌មានចូលរួម" },
];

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
  title_km?: string;
  excerpt_km?: string;
  description_km?: string;
  badge_km?: string;
  author_km?: string;
  read_time_km?: string;
}

const badgeColorOptions = [
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
  { value: 'primary', label: 'Primary' },
  { value: 'orange', label: 'Orange' },
  { value: 'red', label: 'Red' },
  { value: 'purple', label: 'Purple' },
];

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<"news" | "events" | "gallery" | "reports">("news");
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  
  const [activeCategory, setActiveCategory] = useState("all");
  const [articles, setArticles] = useState<Article[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [newsCategoryItems, setNewsCategoryItems] =
    useState<NewsCategoryTabItem[]>(DEFAULT_NEWS_CATEGORY_TABS);
  const [newsCategoryRowId, setNewsCategoryRowId] = useState<string | null>(null);
  const [newsCategoryDraft, setNewsCategoryDraft] = useState<NewsCategoryTabItem[] | null>(null);
  const [isSavingCategories, setIsSavingCategories] = useState(false);
  const [transparencyPage, setTransparencyPage] = useState<TransparencyPageContent | null>(null);
  const [transparencyPageId, setTransparencyPageId] = useState<string | null>(null);
  const [annualReportsRows, setAnnualReportsRows] = useState<AnnualReportRow[]>([]);
  const [financialDocumentsRows, setFinancialDocumentsRows] = useState<FinancialDocumentRow[]>([]);
  const [transparencyLoading, setTransparencyLoading] = useState(true);
  const [transparencyMigrationNeeded, setTransparencyMigrationNeeded] = useState(false);
  const language = useSiteLanguage();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const isKhmer = language === "km";

  const categoryTabSource = isEditing && newsCategoryDraft ? newsCategoryDraft : newsCategoryItems;
  const categories = categoryTabSource.map((c) => ({
    id: c.id,
    label: isKhmer ? c.label_km : c.label_en,
  }));

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#annual-reports") {
      setActiveTab("reports");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/resources-transparency");
        if (!res.ok) throw new Error("transparency fetch failed");
        const data = await res.json();
        if (cancelled) return;
        setAnnualReportsRows(Array.isArray(data.annualReports) ? data.annualReports : []);
        setFinancialDocumentsRows(Array.isArray(data.financialDocuments) ? data.financialDocuments : []);
        setTransparencyMigrationNeeded(!!data.migrationNeeded);
        if (data.page?.content) {
          setTransparencyPage(data.page.content as TransparencyPageContent);
          setTransparencyPageId(data.page.id ?? null);
        } else {
          setTransparencyPageId(null);
        }
      } catch {
        if (!cancelled) {
          setAnnualReportsRows([]);
          setFinancialDocumentsRows([]);
        }
      } finally {
        if (!cancelled) setTransparencyLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setMounted(true);
    checkAuth();
    if (activeTab === "news") {
      fetchArticles();
      fetchNewsCategories();
    }
  }, [activeTab]);

  useEffect(() => {
    const ids = newsCategoryItems.map((c) => c.id);
    if (ids.length === 0) return;
    setActiveCategory((prev) =>
      ids.includes(prev) ? prev : ids.includes("all") ? "all" : ids[0]
    );
  }, [newsCategoryItems]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const refreshTransparency = async () => {
    try {
      const res = await fetch("/api/resources-transparency");
      if (!res.ok) return;
      const data = await res.json();
      setAnnualReportsRows(Array.isArray(data.annualReports) ? data.annualReports : []);
      setFinancialDocumentsRows(Array.isArray(data.financialDocuments) ? data.financialDocuments : []);
      setTransparencyMigrationNeeded(!!data.migrationNeeded);
      if (data.page?.content) {
        setTransparencyPage(data.page.content as TransparencyPageContent);
        setTransparencyPageId(data.page.id ?? null);
      }
    } catch {
      /* ignore */
    }
  };

  const fetchArticles = async () => {
    const response = await fetch('/api/news');
    if (response.ok) {
      const data = await response.json();
      setArticles(data);
    }
  };

  const fetchNewsCategories = async () => {
    try {
      const response = await fetch("/api/resources-news-categories");
      if (!response.ok) return;
      const data = await response.json();
      if (data.id && Array.isArray(data.items) && data.items.length > 0) {
        setNewsCategoryRowId(data.id);
        setNewsCategoryItems(data.items as NewsCategoryTabItem[]);
      }
    } catch {
      /* keep defaults */
    }
  };

  const removeNewsCategoryRow = (idx: number) => {
    if (!newsCategoryDraft || newsCategoryDraft.length <= 1) return;
    const removed = newsCategoryDraft[idx];
    const next = newsCategoryDraft.filter((_, i) => i !== idx);
    setNewsCategoryDraft(next);
    if (activeCategory === removed.id) {
      const ids = next.map((c) => c.id);
      setActiveCategory(ids.includes("all") ? "all" : ids[0]);
    }
  };

  const handleSaveNewsCategories = async () => {
    if (!newsCategoryRowId || !newsCategoryDraft) return;
    setIsSavingCategories(true);
    try {
      const response = await fetch("/api/resources-news-categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: newsCategoryRowId, items: newsCategoryDraft }),
      });
      if (response.ok) {
        const updated = await response.json();
        const next = updated.items as NewsCategoryTabItem[];
        const ids = next.map((c) => c.id);
        setNewsCategoryItems(next);
        setNewsCategoryDraft(next.map((x) => ({ ...x })));
        setActiveCategory((prev) =>
          ids.includes(prev) ? prev : ids.includes("all") ? "all" : ids[0]
        );
      } else {
        const err = await response.json().catch(() => ({}));
        alert(err.error || "Failed to save category labels");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to save category labels");
    } finally {
      setIsSavingCategories(false);
    }
  };

  const handleRsvp = (eventTitle: string) => {
    setSelectedEvent(eventTitle);
    setShowRsvpModal(true);
  };

  const handleEdit = () => {
    setNewsCategoryDraft(newsCategoryItems.map((x) => ({ ...x })));
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setNewsCategoryDraft(null);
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
      title_km: '',
      excerpt_km: '',
      description_km: '',
      badge_km: '',
      author_km: '',
      read_time_km: '',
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

  const articleTitle = (a: Article) =>
    isKhmer && a.title_km?.trim() ? a.title_km : a.title;
  const articleBlurb = (a: Article) =>
    isKhmer && (a.excerpt_km?.trim() || a.description_km?.trim())
      ? (a.excerpt_km?.trim() || a.description_km || "")
      : (a.excerpt || a.description);
  const articleBadge = (a: Article) =>
    isKhmer && a.badge_km?.trim() ? a.badge_km : a.badge;
  const articleAuthor = (a: Article) =>
    isKhmer && a.author_km?.trim() ? a.author_km : a.author;
  const articleReadTime = (a: Article) =>
    isKhmer && a.read_time_km?.trim() ? a.read_time_km : a.read_time;

  const tabs = [
    { id: "news" as const, label: isKhmer ? "ព័ត៌មាន" : "News" },
    { id: "events" as const, label: isKhmer ? "កម្មវិធី" : "Events" },
    { id: "gallery" as const, label: isKhmer ? "កម្រងរូបភាព" : "Gallery" },
    { id: "reports" as const, label: isKhmer ? "របាយការណ៍ប្រចាំឆ្នាំ" : "Annual Reports" },
  ];

  return (
    <>
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-semibold transition-all whitespace-nowrap border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === "reports" && (
        <FadeInSection>
        <ResourcesTransparencyTab
          transparencyPage={transparencyPage}
          transparencyPageId={transparencyPageId}
          annualReports={annualReportsRows}
          financialDocuments={financialDocumentsRows}
          loading={transparencyLoading}
          isKhmer={isKhmer}
          isAuthenticated={isAuthenticated}
          onRefresh={refreshTransparency}
          migrationNeeded={transparencyMigrationNeeded}
        />
        </FadeInSection>
      )}

      {activeTab === "news" && (
        <FadeInSection>
        <>
          {!mounted ? (
            <section className="py-20 bg-white">
              <div className="mx-auto max-w-7xl px-6">
                <div className="text-center py-20">
                  <p className="text-gray-500">Loading articles...</p>
                </div>
              </div>
            </section>
          ) : (
            <>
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
                  {isEditing && newsCategoryDraft && (
                    <div className="mb-10 max-w-4xl mx-auto p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        News filter categories
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Labels for the pill buttons. Filter IDs must stay aligned with article categories (do not change IDs unless you update articles). At least one category must remain; use Remove to drop a tab from the bar (articles with that category still exist—assign another category in each article if needed).
                      </p>
                      <div className="space-y-4 mb-4">
                        {newsCategoryDraft.map((row, idx) => (
                          <div
                            key={row.id}
                            className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
                          >
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Filter ID
                              </label>
                              <input
                                type="text"
                                readOnly
                                value={row.id}
                                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg bg-gray-100 text-sm text-gray-700"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                English label
                              </label>
                              <input
                                type="text"
                                value={row.label_en}
                                onChange={(e) => {
                                  const next = [...newsCategoryDraft];
                                  next[idx] = { ...next[idx], label_en: e.target.value };
                                  setNewsCategoryDraft(next);
                                }}
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Khmer label
                              </label>
                              <input
                                type="text"
                                value={row.label_km}
                                onChange={(e) => {
                                  const next = [...newsCategoryDraft];
                                  next[idx] = { ...next[idx], label_km: e.target.value };
                                  setNewsCategoryDraft(next);
                                }}
                                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                                lang="km"
                                dir="ltr"
                              />
                            </div>
                            <div className="flex sm:justify-end sm:pb-0.5">
                              <button
                                type="button"
                                onClick={() => removeNewsCategoryRow(idx)}
                                disabled={newsCategoryDraft.length <= 1}
                                title={
                                  newsCategoryDraft.length <= 1
                                    ? "At least one category is required"
                                    : "Remove this filter tab"
                                }
                                className="w-full sm:w-auto px-3 py-2 rounded-lg border-2 border-red-200 text-red-700 text-sm font-semibold hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleSaveNewsCategories}
                        disabled={isSavingCategories || !newsCategoryRowId}
                        className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSavingCategories ? "Saving…" : "Save category labels"}
                      </button>
                      {!newsCategoryRowId && (
                        <p className="mt-2 text-sm text-amber-700">
                          Run migration <code className="bg-amber-100 px-1 rounded">071_resources_news_category_tabs.sql</code>{" "}
                          to enable saving.
                        </p>
                      )}
                    </div>
                  )}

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
                                alt={articleTitle(article)}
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
                              <span className="text-sm text-gray-500">{articleBadge(article)}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                              {articleTitle(article)}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">{articleBlurb(article)}</p>
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <span>{articleAuthor(article)}</span>
                              <span>{articleReadTime(article)}</span>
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
                                alt={articleTitle(article)}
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
                              <span className="text-sm text-gray-500">{articleBadge(article)}</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                              {articleTitle(article)}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">{articleBlurb(article)}</p>
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <span>{articleAuthor(article)}</span>
                              <span>{articleReadTime(article)}</span>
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

                      <div className="pt-4 border-t border-gray-200 space-y-4">
                        <p className="text-sm font-semibold text-gray-800">Khmer (ខ្មែរ) — optional</p>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Title (Khmer)</label>
                          <input
                            type="text"
                            value={editingArticle.title_km || ""}
                            onChange={(e) => setEditingArticle({ ...editingArticle, title_km: e.target.value })}
                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                            placeholder="ចំណងជើង"
                            lang="km"
                            dir="ltr"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Excerpt (Khmer)</label>
                          <textarea
                            value={editingArticle.excerpt_km || ""}
                            onChange={(e) => setEditingArticle({ ...editingArticle, excerpt_km: e.target.value })}
                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                            rows={3}
                            placeholder="អត្ថបទខ្លី…"
                            lang="km"
                            dir="ltr"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Full Description (Khmer)</label>
                          <textarea
                            value={editingArticle.description_km || ""}
                            onChange={(e) => setEditingArticle({ ...editingArticle, description_km: e.target.value })}
                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                            rows={4}
                            placeholder="ពិពណ៌នាពេញលេញ…"
                            lang="km"
                            dir="ltr"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2">Author (Khmer)</label>
                            <input
                              type="text"
                              value={editingArticle.author_km || ""}
                              onChange={(e) => setEditingArticle({ ...editingArticle, author_km: e.target.value })}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                              placeholder="អ្នកនិពន្ធ"
                              lang="km"
                              dir="ltr"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2">Read time (Khmer)</label>
                            <input
                              type="text"
                              value={editingArticle.read_time_km || ""}
                              onChange={(e) => setEditingArticle({ ...editingArticle, read_time_km: e.target.value })}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                              placeholder="ឧ. អាន ៥ នាទី"
                              lang="km"
                              dir="ltr"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Date badge (Khmer)</label>
                          <input
                            type="text"
                            value={editingArticle.badge_km || ""}
                            onChange={(e) => setEditingArticle({ ...editingArticle, badge_km: e.target.value })}
                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                            placeholder="ឧ. ១៥ មីនា ២០២៦"
                            lang="km"
                            dir="ltr"
                          />
                        </div>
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

              <section className="py-20 bg-gray-50">
                <div className="mx-auto max-w-7xl px-6">
                  <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">{isKhmer ? "ជាវព្រឹត្តិប័ត្រព័ត៌មានរបស់យើង" : "Subscribe to Our Newsletter"}</h2>
                    <p className="text-lg text-gray-600 mb-8">{isKhmer ? "ទទួលបានព័ត៌មានថ្មីៗប្រចាំខែអំពីកម្មវិធីរបស់យើង រឿងរ៉ាវអំពីផលប៉ះពាល់ និងឱកាសដើម្បីចូលរួម។" : "Get monthly updates on our programs, impact stories, and opportunities to get involved."}</p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                      <input
                        type="email"
                        placeholder={isKhmer ? "បញ្ចូលអ៊ីមែលរបស់អ្នក" : "Enter your email"}
                        className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                      />
                      <button
                        type="submit"
                        className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue whitespace-nowrap"
                      >
                        {isKhmer ? "ជាវ" : "Subscribe"}
                      </button>
                    </form>
                    <p className="text-sm text-gray-500 mt-4">{isKhmer ? "យើងគោរពភាពឯកជនរបស់អ្នក។ ឈប់ជាវនៅពេលណាក៏បាន។" : "We respect your privacy. Unsubscribe anytime."}</p>
                  </div>
                </div>
              </section>

              <EditablePressItems />
            </>
          )}
        </>
        </FadeInSection>
      )}

      {activeTab === "events" && (
        <FadeInSection>
        <>
          {/* <EditableUpcomingEvents onRsvp={handleRsvp} /> */}

          <EditablePastEvents />

          <EditableHostEvent />

          {showRsvpModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
                <button
                  onClick={() => setShowRsvpModal(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">RSVP for Event</h3>
                <p className="text-gray-600 mb-6">{selectedEvent}</p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you for your RSVP! We'll send confirmation details to your email.");
                    setShowRsvpModal(false);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Attendees</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900">
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5+</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                  >
                    Confirm RSVP
                  </button>
                </form>
              </div>
            </div>
          )}
        </>
        </FadeInSection>
      )}

      {activeTab === "gallery" && (
        <FadeInSection>
        <>
          <EditableGallery />

          <EditableVideoStories />

          <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">{isKhmer ? "ចែករំលែករូបថតរបស់អ្នក" : "Share Your Photos"}</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {isKhmer ? "ធ្លាប់ធ្វើការស្ម័គ្រចិត្តជាមួយយើង ឬបានទៅទស្សនាកម្មវិធីរបស់យើង? ចែករំលែករូបថតរបស់អ្នក ហើយជួយរៀបរាប់រឿងរ៉ាវរបស់យើង!" : "Volunteered with us or visited our programs? Share your photos and help tell our story!"}
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {isKhmer ? "ដាក់រូបថត" : "Submit Photos"}
              </a>
            </div>
          </section>
        </>
        </FadeInSection>
      )}
    </>
  );
}
