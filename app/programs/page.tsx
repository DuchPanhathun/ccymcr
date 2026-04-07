"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from '@supabase/ssr';
import EditableProgramsApproach from "@/components/EditableProgramsApproach";
import Image from "next/image";
import TestImage from "../../public/test1.jpg"
import FadeInSection from "@/components/FadeInSection";

interface Program {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: "primary" | "orange" | "blue" | "red" | "green";
  link: string;
  footer_text?: string;
  category?: string;
  countries?: number;
  beneficiaries?: string;
  display_order: number;
  goal?: string;
  priority_activities?: string;
  image?: string;
  images?: string[];
  gallery_images?: string[];
  title_km?: string;
  description_km?: string;
  badge_km?: string;
  goal_km?: string;
  priority_activities_km?: string;
  beneficiaries_km?: string;
  footer_text_km?: string;
}

interface Category {
  id: string;
  label: string;
  display_order: number;
}

export default function ProgramsPage() {
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditingCategories, setIsEditingCategories] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentGalleryImageIndex, setCurrentGalleryImageIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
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

  const badgeColorOptions = [
    { value: 'green', label: 'Green' },
    { value: 'blue', label: 'Blue' },
    { value: 'primary', label: 'Primary' },
    { value: 'orange', label: 'Orange' },
    { value: 'red', label: 'Red' },
    { value: 'purple', label: 'Purple' },
  ];

  // fetchPrograms, fetchCategories, and checkAuth are stable enough here; suppress exhaustive-deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchPrograms();
    fetchCategories();
    checkAuth();
  }, []);

  useEffect(() => {
    if (programs.length > 0 && !selectedProgramId) {
      setSelectedProgramId(programs[0].id);
    }
  }, [programs, selectedProgramId]);

  useEffect(() => {
    setCurrentImageIndex(0);
    setCurrentGalleryImageIndex(0);
  }, [selectedProgramId]);

  useEffect(() => {
    const handleLanguageChange = (e: Event) => {
      setLanguage((e as CustomEvent<string>).detail as "en" | "km");
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchPrograms = async () => {
    const response = await fetch('/api/programs');
    if (response.ok) {
      const data = await response.json();
      const programsWithImages = data.map((program: Program) => {
        if (!program.images || program.images.length === 0) {
          if (program.image) {
            return { ...program, images: [program.image] };
          }
        }
        return program;
      });
      setPrograms(programsWithImages);
    }
  };

  const fetchCategories = async () => {
    const response = await fetch('/api/categories');
    if (response.ok) {
      const data = await response.json();
      setCategories(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingProgram(null);
    setIsAdding(false);
  };

  const handleEditProgram = (program: Program) => {
    setEditingProgram(program);
  };

  const handleAddNew = () => {
    const newProgram: Program = {
      id: 'new',
      title: '',
      description: '',
      badge: 'Active',
      badge_color: 'green',
      link: '/programs/',
      footer_text: '',
      display_order: programs.length + 1,
      category: 'other',
      countries: 0,
      beneficiaries: '',
      goal: '',
      priority_activities: '',
      image: '',
      images: [],
      gallery_images: [],
      title_km: '',
      description_km: '',
      badge_km: '',
      goal_km: '',
      priority_activities_km: '',
      beneficiaries_km: '',
      footer_text_km: '',
    };
    setEditingProgram(newProgram);
    setIsAdding(true);
  };

  const handleImageUpload = async (file: File) => {
    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `programs/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) {
        alert('Failed to upload image: ' + uploadError.message);
        console.error('Upload error:', uploadError);
        return;
      }

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      if (editingProgram) {
        const currentImages = editingProgram.images || [];
        setEditingProgram({ 
          ...editingProgram, 
          images: [...currentImages, data.publicUrl],
          image: currentImages.length === 0 ? data.publicUrl : editingProgram.image
        });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleGalleryImageUpload = async (file: File) => {
    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `programs/gallery/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) {
        alert('Failed to upload gallery image: ' + uploadError.message);
        console.error('Upload error:', uploadError);
        return;
      }

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      if (editingProgram) {
        const currentGalleryImages = editingProgram.gallery_images || [];
        if (currentGalleryImages.length < 4) {
          setEditingProgram({ 
            ...editingProgram, 
            gallery_images: [...currentGalleryImages, data.publicUrl]
          });
        }
      }
    } catch (error) {
      console.error('Error uploading gallery image:', error);
      alert('Failed to upload gallery image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveProgram = async () => {
    if (!editingProgram) return;

    setIsSaving(true);
    try {
      if (isAdding) {
        const response = await fetch('/api/programs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingProgram),
        });

        if (response.ok) {
          const newProgram = await response.json();
          setPrograms([...programs, newProgram]);
          setIsAdding(false);
        } else {
          alert('Failed to add program');
        }
      } else {
        const response = await fetch('/api/programs', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingProgram),
        });

        if (response.ok) {
          const updatedProgram = await response.json();
          setPrograms(programs.map((p) => (p.id === updatedProgram.id ? updatedProgram : p)));
        } else {
          alert('Failed to update program');
        }
      }
      setEditingProgram(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save program');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProgram = async (id: string) => {
    if (!confirm('Are you sure you want to delete this program?')) return;

    try {
      const response = await fetch(`/api/programs?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setPrograms(programs.filter((p) => p.id !== id));
      } else {
        alert('Failed to delete program');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete program');
    }
  };

  const handleAddCategory = () => {
    const newCategory: Category = {
      id: '',
      label: '',
      display_order: categories.length,
    };
    setEditingCategory(newCategory);
    setIsAddingCategory(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setIsAddingCategory(false);
  };

  const handleSaveCategory = async () => {
    if (!editingCategory || !editingCategory.label) return;

    setIsSaving(true);
    try {
      if (isAddingCategory) {
        // Generate ID from label (lowercase, replace spaces with hyphens)
        const id = editingCategory.label.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        const categoryToSave = { ...editingCategory, id };

        const response = await fetch('/api/categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(categoryToSave),
        });

        if (response.ok) {
          const newCategory = await response.json();
          setCategories([...categories, newCategory]);
        } else {
          alert('Failed to add category');
        }
      } else {
        const response = await fetch('/api/categories', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingCategory),
        });

        if (response.ok) {
          const updatedCategory = await response.json();
          setCategories(categories.map((c) => (c.id === updatedCategory.id ? updatedCategory : c)));
        } else {
          alert('Failed to update category');
        }
      }
      setEditingCategory(null);
      setIsAddingCategory(false);
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Failed to save category');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (id === 'all') {
      alert('Cannot delete "All Programs" category');
      return;
    }

    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await fetch(`/api/categories?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setCategories(categories.filter((c) => c.id !== id));
      } else {
        alert('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Failed to delete category');
    }
  };

  const selectedProgram = programs.find(p => p.id === selectedProgramId);

  const t = (en: string | undefined, km: string | undefined) =>
    language === "km" && km?.trim() ? km : (en ?? "");
  const countriesLabel = "Provinces";

  const isKhmer = language === "km";

  return (
    <>
      {/* Navigation Tabs */}
      <div className="bg-white border border-gray-200 sticky top-[72px] z-40 relative group rounded-lg overflow-hidden">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-8 z-10 p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Programs"
          >
            <svg
              className="w-4 h-4 text-gray-700"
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
          <div className="absolute top-4 right-8 z-10 flex gap-2">
            <button
              onClick={handleAddNew}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold text-sm"
            >
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Program
              </span>
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all font-semibold text-sm"
            >
              Done
            </button>
          </div>
        )}

        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center overflow-x-auto scrollbar-hide py-2">
            {programs.map((program, index) => (
              <div key={program.id} className="flex items-center flex-shrink-0">
                <div className="relative group/item">
                  <button
                    onClick={() => setSelectedProgramId(program.id)}
                    className={`w-[280px] h-[60px] font-semibold transition-all overflow-hidden relative rounded-lg ${
                      selectedProgramId === program.id
                        ? "bg-primary/20 text-primary"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="absolute inset-0 flex min-w-0 items-center justify-center overflow-hidden px-3">
                      <span className="w-full truncate text-center">
                        {t(program.title, program.title_km)}
                      </span>
                    </div>
                  </button>
                  {isEditing && (
                    <div className="absolute -top-2 -right-2 flex gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity z-20">
                      <button
                        onClick={() => handleEditProgram(program)}
                        className="p-1.5 bg-primary text-white rounded-full shadow-lg hover:bg-[#0d8a40] hover:scale-110 transition-all duration-300"
                        title="Edit"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteProgram(program.id)}
                        className="p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 hover:scale-110 transition-all duration-300"
                        title="Delete"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                </div>
                {index < programs.length - 1 && (
                  <div className="text-gray-300 text-2xl font-light flex-shrink-0 px-3">
                    |
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <FadeInSection>
      {selectedProgram ? (
        <>
          {/* Full-Width Hero Carousel */}
          {selectedProgram.images && selectedProgram.images.length > 0 && (
            <section className="relative w-full h-[500px] overflow-hidden">
              <img
                src={selectedProgram.images[currentImageIndex]}
                alt={`${t(selectedProgram.title, selectedProgram.title_km)} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Carousel Navigation */}
              {selectedProgram.images.length > 1 && (
                <>
                  {/* Previous Button */}
                  <button
                    onClick={() => setCurrentImageIndex((prev) => 
                      prev === 0 ? selectedProgram.images!.length - 1 : prev - 1
                    )}
                    className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/30 transition-all shadow-lg z-10"
                    title="Previous image"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  {/* Next Button */}
                  <button
                    onClick={() => setCurrentImageIndex((prev) => 
                      prev === selectedProgram.images!.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/30 transition-all shadow-lg z-10"
                    title="Next image"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Dots Indicator */}
                  <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {selectedProgram.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === currentImageIndex
                            ? 'bg-white w-8'
                            : 'bg-white/50 hover:bg-white/75 w-2.5'
                        }`}
                        title={`Go to image ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Image Counter */}
                  <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold z-10">
                    {currentImageIndex + 1} / {selectedProgram.images.length}
                  </div>
                </>
              )}

              {/* Hero Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0">
                <div className="mx-auto max-w-7xl px-8 pb-12">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h1 className="text-5xl font-bold text-white drop-shadow-lg" lang={language === "km" ? "km" : "en"}>
                      {t(selectedProgram.title, selectedProgram.title_km)}
                    </h1>
                    <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full font-semibold text-sm whitespace-nowrap" lang={language === "km" ? "km" : "en"}>
                      {t(selectedProgram.badge, selectedProgram.badge_km)}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    {selectedProgram.countries !== undefined && selectedProgram.countries > 0 && (
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-white font-semibold">{selectedProgram.countries} {countriesLabel}</span>
                      </div>
                    )}
                    {(selectedProgram.beneficiaries || selectedProgram.beneficiaries_km) && (
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        <span className="text-white font-semibold" lang={language === "km" ? "km" : "en"}>{t(selectedProgram.beneficiaries, selectedProgram.beneficiaries_km)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* No Image Header */}
          {(!selectedProgram.images || selectedProgram.images.length === 0) && (
            <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent py-16 border-b border-gray-100">
              <div className="mx-auto max-w-7xl px-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h1 className="text-5xl font-bold text-gray-900" lang={language === "km" ? "km" : "en"}>
                    {t(selectedProgram.title, selectedProgram.title_km)}
                  </h1>
                  <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-semibold text-sm whitespace-nowrap border border-primary/20" lang={language === "km" ? "km" : "en"}>
                    {t(selectedProgram.badge, selectedProgram.badge_km)}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  {selectedProgram.countries !== undefined && selectedProgram.countries > 0 && (
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700 font-semibold">{selectedProgram.countries} {countriesLabel}</span>
                    </div>
                  )}
                  {(selectedProgram.beneficiaries || selectedProgram.beneficiaries_km) && (
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span className="text-gray-700 font-semibold" lang={language === "km" ? "km" : "en"}>{t(selectedProgram.beneficiaries, selectedProgram.beneficiaries_km)}</span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Program Content - Full Width */}
          <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-8 space-y-12">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-1 w-full">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {isKhmer ? 'ទិដ្ឋភាពទូទៅនៃកម្មវិធី' : 'Program Overview'}
                    </h3>
                    <p className="text-gray-700 text-lg leading-relaxed" lang={language === "km" ? "km" : "en"}>
                      {t(selectedProgram.description, selectedProgram.description_km)}
                    </p>
                  </div>

                  {/* Goal */}
                  {(selectedProgram.goal || selectedProgram.goal_km) && (
                    <div className="bg-gradient-to-br from-blue-50 to-primary/5 rounded-xl p-8 border border-blue-100 mt-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                        {isKhmer ? 'គោលបំណង' : 'Goal'}
                      </h3>
                      <p className="text-gray-700 text-lg leading-relaxed" lang={language === "km" ? "km" : "en"}>
                        {t(selectedProgram.goal, selectedProgram.goal_km)}
                      </p>
                    </div>
                  )}
                </div>
                {selectedProgram.gallery_images && selectedProgram.gallery_images.length > 0 && (
                  <div className="w-full md:w-auto md:max-w-[450px] lg:max-w-[550px] md:flex-shrink-0">
                    {/* Desktop/Tablet: 2x2 Grid */}
                    <div className="hidden md:grid grid-cols-2 gap-3">
                      {selectedProgram.gallery_images.slice(0, 4).map((galleryImage, idx) => (
                        <button
                          key={idx}
                          onClick={() => setLightboxImage(galleryImage)}
                          className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-lg hover:border-primary hover:shadow-lg transition-all cursor-pointer group"
                        >
                          <img
                            src={galleryImage}
                            alt={`${t(selectedProgram.title, selectedProgram.title_km)} gallery ${idx + 1}`}
                            className="w-full h-40 lg:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </button>
                      ))}
                    </div>
                    
                    {/* Mobile: Single Image Carousel */}
                    <div className="md:hidden relative w-full">
                      <button
                        onClick={() => setLightboxImage(selectedProgram.gallery_images![currentGalleryImageIndex])}
                        className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-lg w-full block"
                      >
                        <img
                          src={selectedProgram.gallery_images[currentGalleryImageIndex]}
                          alt={`${t(selectedProgram.title, selectedProgram.title_km)} gallery ${currentGalleryImageIndex + 1}`}
                          className="w-full h-64 object-cover"
                        />
                      </button>
                      
                      {selectedProgram.gallery_images.length > 1 && (
                        <>
                          {/* Navigation Arrows */}
                          <button
                            onClick={() => setCurrentGalleryImageIndex((prev) => 
                              prev === 0 ? selectedProgram.gallery_images!.length - 1 : prev - 1
                            )}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full hover:bg-white shadow-md z-10"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => setCurrentGalleryImageIndex((prev) => 
                              prev === selectedProgram.gallery_images!.length - 1 ? 0 : prev + 1
                            )}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full hover:bg-white shadow-md z-10"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                          
                          {/* Dots Indicator */}
                          <div className="flex justify-center gap-1.5 mt-3">
                            {selectedProgram.gallery_images.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={() => setCurrentGalleryImageIndex(idx)}
                                className={`h-2 rounded-full transition-all ${
                                  idx === currentGalleryImageIndex
                                    ? 'bg-primary w-6'
                                    : 'bg-gray-300 hover:bg-gray-400 w-2'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Priority Activities */}
              {(selectedProgram.priority_activities || selectedProgram.priority_activities_km) && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                    {isKhmer ? 'ចង្កោមសកម្មភាពអាទិភាព' : 'Priority Activity Clusters'}
                  </h3>
                  <div className="grid gap-4">
                    {t(selectedProgram.priority_activities, selectedProgram.priority_activities_km).split('\n').filter(line => line.trim()).map((activity, idx) => (
                      <div 
                        key={idx}
                        className="flex items-start gap-4 p-5 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                      >
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold mt-0.5">
                          {idx + 1}
                        </div>
                        <span className="text-gray-700 text-lg leading-relaxed flex-1" lang={language === "km" ? "km" : "en"}>
                          {activity.trim()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
          <div className="mx-auto max-w-7xl px-8">
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-300 p-16 text-center shadow-lg">
              <div className="bg-gradient-to-br from-gray-100 to-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="text-gray-600 font-semibold text-lg mb-2">No Program Selected</p>
              <p className="text-gray-500 text-sm">Choose a program from the tabs above to view its details</p>
            </div>
          </div>
        </section>
      )}
      </FadeInSection>

      {editingProgram && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-gray-200">
            <div className="bg-gradient-to-r from-primary to-[#0d8a40] p-6">
              <h3 className="text-2xl font-bold text-white">
                {isAdding ? 'Add New Program' : 'Edit Program'}
              </h3>
            </div>

            <div className="overflow-y-auto max-h-[calc(95vh-180px)] p-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={editingProgram.title}
                    onChange={(e) => setEditingProgram({ ...editingProgram, title: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                    placeholder="Enter program title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={editingProgram.description}
                    onChange={(e) => setEditingProgram({ ...editingProgram, description: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                    rows={4}
                    placeholder="Brief description of the program"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Goal</label>
                  <textarea
                    value={editingProgram.goal || ''}
                    onChange={(e) => setEditingProgram({ ...editingProgram, goal: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                    rows={3}
                    placeholder="What is this program trying to achieve?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{isKhmer ? 'ចង្កោមសកម្មភាពអាទិភាព' : 'Priority Activity Clusters'}</label>
                  <textarea
                    value={editingProgram.priority_activities || ''}
                    onChange={(e) => setEditingProgram({ ...editingProgram, priority_activities: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                    rows={6}
                    placeholder="List key activities (one per line)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Program Images</label>
                  <div className="space-y-3">
                    {editingProgram.images && editingProgram.images.length > 0 && (
                      <div className="space-y-2">
                        {editingProgram.images.map((imageUrl, idx) => (
                          <div key={idx} className="relative w-full h-40 rounded-xl overflow-hidden border-2 border-gray-200 group/image">
                            <img
                              src={imageUrl}
                              alt={`Program image ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center gap-3">
                              <div className="text-white font-semibold text-sm bg-black/60 px-3 py-1 rounded-full">
                                Image {idx + 1}
                              </div>
                              <button
                                onClick={() => {
                                  const newImages = editingProgram.images!.filter((_, i) => i !== idx);
                                  setEditingProgram({ 
                                    ...editingProgram, 
                                    images: newImages,
                                    image: newImages.length > 0 ? newImages[0] : ''
                                  });
                                }}
                                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-lg"
                                title="Remove image"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value=""
                        onChange={(e) => {
                          if (e.target.value.trim()) {
                            const currentImages = editingProgram.images || [];
                            setEditingProgram({ 
                              ...editingProgram, 
                              images: [...currentImages, e.target.value.trim()],
                              image: currentImages.length === 0 ? e.target.value.trim() : editingProgram.image
                            });
                            e.target.value = '';
                          }
                        }}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            const currentImages = editingProgram.images || [];
                            setEditingProgram({ 
                              ...editingProgram, 
                              images: [...currentImages, e.currentTarget.value.trim()],
                              image: currentImages.length === 0 ? e.currentTarget.value.trim() : editingProgram.image
                            });
                            e.currentTarget.value = '';
                          }
                        }}
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                        placeholder="Paste image URL and press Enter"
                      />
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            files.forEach(file => handleImageUpload(file));
                          }}
                          className="hidden"
                          disabled={isUploadingImage}
                        />
                        <div className="px-5 py-3 bg-gradient-to-r from-primary to-[#0d8a40] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold disabled:opacity-50 flex items-center gap-2 whitespace-nowrap">
                          {isUploadingImage ? (
                            <>
                              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>Upload</span>
                            </>
                          )}
                        </div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 italic">Upload multiple images or paste image URLs (press Enter to add)</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Gallery Images (2x2 Grid)</label>
                  <div className="space-y-3">
                    {editingProgram.gallery_images && editingProgram.gallery_images.length > 0 && (
                      <div className="grid grid-cols-2 gap-2">
                        {editingProgram.gallery_images.map((imageUrl, idx) => (
                          <div key={idx} className="relative w-full h-32 rounded-lg overflow-hidden border-2 border-gray-200 group/galleryimage">
                            <img
                              src={imageUrl}
                              alt={`Gallery image ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/galleryimage:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <div className="text-white font-semibold text-xs bg-black/60 px-2 py-1 rounded-full">
                                {idx + 1}
                              </div>
                              <button
                                onClick={() => {
                                  const newGalleryImages = editingProgram.gallery_images!.filter((_, i) => i !== idx);
                                  setEditingProgram({ 
                                    ...editingProgram, 
                                    gallery_images: newGalleryImages
                                  });
                                }}
                                className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-lg"
                                title="Remove image"
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value=""
                        onChange={(e) => {
                          if (e.target.value.trim()) {
                            const currentGalleryImages = editingProgram.gallery_images || [];
                            if (currentGalleryImages.length < 4) {
                              setEditingProgram({ 
                                ...editingProgram, 
                                gallery_images: [...currentGalleryImages, e.target.value.trim()]
                              });
                              e.target.value = '';
                            } else {
                              alert('Maximum 4 gallery images allowed');
                            }
                          }
                        }}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            const currentGalleryImages = editingProgram.gallery_images || [];
                            if (currentGalleryImages.length < 4) {
                              setEditingProgram({ 
                                ...editingProgram, 
                                gallery_images: [...currentGalleryImages, e.currentTarget.value.trim()]
                              });
                              e.currentTarget.value = '';
                            } else {
                              alert('Maximum 4 gallery images allowed');
                            }
                          }
                        }}
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                        placeholder="Paste image URL and press Enter (max 4)"
                        disabled={editingProgram.gallery_images && editingProgram.gallery_images.length >= 4}
                      />
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            const currentGalleryImages = editingProgram.gallery_images || [];
                            if (currentGalleryImages.length + files.length > 4) {
                              alert('Maximum 4 gallery images allowed');
                              return;
                            }
                            files.forEach(file => handleGalleryImageUpload(file));
                          }}
                          className="hidden"
                          disabled={isUploadingImage || (editingProgram.gallery_images && editingProgram.gallery_images.length >= 4)}
                        />
                        <div className={`px-5 py-3 bg-gradient-to-r from-primary to-[#0d8a40] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold flex items-center gap-2 whitespace-nowrap ${(isUploadingImage || (editingProgram.gallery_images && editingProgram.gallery_images.length >= 4)) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          {isUploadingImage ? (
                            <>
                              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>Upload</span>
                            </>
                          )}
                        </div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 italic">Upload or paste gallery image URLs (max 4, shown in 2x2 grid)</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Badge Text</label>
                    <input
                      type="text"
                      value={editingProgram.badge}
                      onChange={(e) => setEditingProgram({ ...editingProgram, badge: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                      placeholder="e.g., Active"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Badge Color</label>
                    <select
                      value={editingProgram.badge_color}
                    onChange={(e) => setEditingProgram({ ...editingProgram, badge_color: e.target.value as Program['badge_color'] })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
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
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select
                    value={editingProgram.category || 'other'}
                    onChange={(e) => setEditingProgram({ ...editingProgram, category: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                  >
                    {categories.filter(c => c.id !== 'all').map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Provinces</label>
                    <input
                      type="number"
                      value={editingProgram.countries || 0}
                      onChange={(e) => setEditingProgram({ ...editingProgram, countries: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                      placeholder="Number of countries"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Beneficiaries</label>
                    <input
                      type="text"
                      value={editingProgram.beneficiaries || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, beneficiaries: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                      placeholder="e.g., 12,000+ students"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Link</label>
                  <input
                    type="text"
                    value={editingProgram.link}
                    onChange={(e) => setEditingProgram({ ...editingProgram, link: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                    placeholder="/programs/..."
                  />
                </div>

                <div className="border-t border-gray-200 pt-6 space-y-5">
                  <h4 className="text-base font-bold text-gray-900">Khmer (ភាសាខ្មែរ)</h4>
                  <p className="text-sm text-gray-500 -mt-2">Optional. When the site language is Khmer, these values are shown when filled; otherwise English is used.</p>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Title (Khmer)</label>
                    <input
                      type="text"
                      lang="km"
                      value={editingProgram.title_km || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, title_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                      placeholder="ចំណងជើង"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Description (Khmer)</label>
                    <textarea
                      lang="km"
                      value={editingProgram.description_km || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, description_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                      rows={4}
                      placeholder="សេចក្តីពិពណ៌នា"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Goal (Khmer)</label>
                    <textarea
                      lang="km"
                      value={editingProgram.goal_km || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, goal_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                      rows={3}
                      placeholder="គោលដៅ"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Priority activity clusters (Khmer)</label>
                    <textarea
                      lang="km"
                      value={editingProgram.priority_activities_km || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, priority_activities_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                      rows={6}
                      placeholder="មួយបន្ទាត់មួយសកម្មភាព"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Badge (Khmer)</label>
                      <input
                        type="text"
                        lang="km"
                        value={editingProgram.badge_km || ''}
                        onChange={(e) => setEditingProgram({ ...editingProgram, badge_km: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                        placeholder="ស្លាក"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Beneficiaries (Khmer)</label>
                      <input
                        type="text"
                        lang="km"
                        value={editingProgram.beneficiaries_km || ''}
                        onChange={(e) => setEditingProgram({ ...editingProgram, beneficiaries_km: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                        placeholder="អត្ថប្រយោជន៍"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Footer text (Khmer)</label>
                    <input
                      type="text"
                      lang="km"
                      value={editingProgram.footer_text_km || ''}
                      onChange={(e) => setEditingProgram({ ...editingProgram, footer_text_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                      placeholder="អត្ថបទបាតកណា"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 bg-gray-50 border-t border-gray-200">
              <button
                onClick={() => {
                  setEditingProgram(null);
                  setIsAdding(false);
                }}
                className="flex-1 px-6 py-3 bg-white text-gray-700 rounded-xl hover:bg-gray-100 transition-all font-semibold border border-gray-300 shadow-sm"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProgram}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-[#0d8a40] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingProgram.title || !editingProgram.description}
              >
                {isSaving ? 'Saving...' : isAdding ? 'Add Program' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-[#0d8a40] p-6">
              <h3 className="text-2xl font-bold text-white">
                {isAddingCategory ? 'Add New Category' : 'Edit Category'}
              </h3>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category Label *</label>
                  <input
                    type="text"
                    value={editingCategory.label}
                    onChange={(e) => setEditingCategory({ ...editingCategory, label: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                    placeholder="e.g., Technology, Agriculture"
                  />
                  {isAddingCategory && editingCategory.label && (
                    <p className="text-xs text-gray-500 mt-2 bg-gray-50 px-3 py-2 rounded-lg">
                      ID will be: <span className="font-mono font-semibold text-primary">{editingCategory.label.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 bg-gray-50 border-t border-gray-200">
              <button
                onClick={() => {
                  setEditingCategory(null);
                  setIsAddingCategory(false);
                }}
                className="flex-1 px-6 py-3 bg-white text-gray-700 rounded-xl hover:bg-gray-100 transition-all font-semibold border border-gray-300 shadow-sm"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-[#0d8a40] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingCategory.label}
              >
                {isSaving ? 'Saving...' : isAddingCategory ? 'Add Category' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all shadow-lg z-10"
            title="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightboxImage}
            alt="Expanded view"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
