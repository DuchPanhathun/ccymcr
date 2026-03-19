"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from '@supabase/ssr';
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";

interface Program {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: string;
  link: string;
  footer_text?: string;
  category?: string;
  countries?: number;
  beneficiaries?: string;
  display_order: number;
}

interface Category {
  id: string;
  label: string;
  display_order: number;
}

export default function ProgramsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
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

  useEffect(() => {
    fetchPrograms();
    fetchCategories();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchPrograms = async () => {
    const response = await fetch('/api/programs');
    if (response.ok) {
      const data = await response.json();
      setPrograms(data);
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
    };
    setEditingProgram(newProgram);
    setIsAdding(true);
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
        if (activeFilter === id) {
          setActiveFilter('all');
        }
      } else {
        alert('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Failed to delete category');
    }
  };

  const filteredPrograms = activeFilter === "all" ? programs : programs.filter((p) => p.category === activeFilter);

  return (
    <>
      <Hero
        variant="centered"
        title="Our Programs & Projects"
        subtitle="Sustainable, community-driven initiatives addressing the root causes of poverty and inequality across the globe."
        primaryCTA={{ text: "Support Our Work", href: "/donate" }}
      />

      <section className="py-20 bg-white relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Programs"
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
          <div className="flex flex-wrap gap-3 justify-center mb-12 relative">
            {categories.map((filter) => (
              <div key={filter.id} className="relative">
                <button
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                    activeFilter === filter.id
                      ? "bg-primary text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {filter.label}
                </button>
                {isEditingCategories && filter.id !== 'all' && (
                  <div className="absolute -top-1 -right-1 flex gap-1">
                    <button
                      onClick={() => handleEditCategory(filter)}
                      className="p-1 bg-primary text-white rounded-full shadow-lg hover:bg-[#0d8a40] transition-all"
                      title="Edit category"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(filter.id)}
                      className="p-1 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
                      title="Delete category"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            ))}
            {isEditingCategories && (
              <button
                onClick={handleAddCategory}
                className="px-6 py-2.5 rounded-full font-semibold bg-green-100 text-green-700 hover:bg-green-200 transition-all"
                title="Add new category"
              >
                + Add Category
              </button>
            )}
            {isAuthenticated && (
              <button
                onClick={() => setIsEditingCategories(!isEditingCategories)}
                className="absolute -right-0 top-0 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-all text-xs"
                title={isEditingCategories ? "Done editing categories" : "Edit categories"}
              >
                {isEditingCategories ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            )}
          </div>

          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredPrograms.length}</span>{" "}
              {activeFilter === "all" ? "programs" : `programs in ${categories.find((f) => f.id === activeFilter)?.label}`}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="relative">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      onClick={() => handleEditProgram(program)}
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
                      onClick={() => handleDeleteProgram(program.id)}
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
                  title={program.title}
                  description={program.description}
                  badge={program.badge}
                  badgeColor={program.badge_color as any}
                  link={program.link}
                  footer={
                    <div className="space-y-2">
                      {program.countries !== undefined && program.countries > 0 && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>{program.countries} Countries</span>
                        </div>
                      )}
                      {program.beneficiaries && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          <span>{program.beneficiaries}</span>
                        </div>
                      )}
                    </div>
                  }
                />
              </div>
            ))}

            {isEditing && (
              <button
                onClick={handleAddNew}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary hover:bg-gray-50 transition-all flex flex-col items-center justify-center min-h-[300px]"
              >
                <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-gray-600 font-semibold">Add New Program</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {editingProgram && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-2xl font-bold mb-6">
              {isAdding ? 'Add New Program' : 'Edit Program'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={editingProgram.title}
                  onChange={(e) => setEditingProgram({ ...editingProgram, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="Program Title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  value={editingProgram.description}
                  onChange={(e) => setEditingProgram({ ...editingProgram, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={4}
                  placeholder="Program Description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Badge Text</label>
                  <input
                    type="text"
                    value={editingProgram.badge}
                    onChange={(e) => setEditingProgram({ ...editingProgram, badge: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., Active, Urgent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Badge Color</label>
                  <select
                    value={editingProgram.badge_color}
                    onChange={(e) => setEditingProgram({ ...editingProgram, badge_color: e.target.value })}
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
                <label className="block text-sm font-semibold mb-2">Category</label>
                <select
                  value={editingProgram.category || 'other'}
                  onChange={(e) => setEditingProgram({ ...editingProgram, category: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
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
                  <label className="block text-sm font-semibold mb-2">Countries</label>
                  <input
                    type="number"
                    value={editingProgram.countries || 0}
                    onChange={(e) => setEditingProgram({ ...editingProgram, countries: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Number of countries"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Beneficiaries</label>
                  <input
                    type="text"
                    value={editingProgram.beneficiaries || ''}
                    onChange={(e) => setEditingProgram({ ...editingProgram, beneficiaries: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., 12,000+ students"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Link</label>
                <input
                  type="text"
                  value={editingProgram.link}
                  onChange={(e) => setEditingProgram({ ...editingProgram, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="/programs/..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingProgram(null);
                  setIsAdding(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProgram}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingProgram.title || !editingProgram.description}
              >
                {isSaving ? 'Saving...' : isAdding ? 'Add Program' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingCategory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-2xl font-bold mb-6">
              {isAddingCategory ? 'Add New Category' : 'Edit Category'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Category Label</label>
                <input
                  type="text"
                  value={editingCategory.label}
                  onChange={(e) => setEditingCategory({ ...editingCategory, label: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Technology, Agriculture"
                />
                {isAddingCategory && editingCategory.label && (
                  <p className="text-xs text-gray-500 mt-1">
                    ID will be: {editingCategory.label.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingCategory(null);
                  setIsAddingCategory(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingCategory.label}
              >
                {isSaving ? 'Saving...' : isAddingCategory ? 'Add Category' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Implement Programs"
            subtitle="Every program follows our proven methodology for sustainable impact."
          />
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Community Assessment</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We listen to local needs and work with community leaders to identify priorities.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Co-Design Solutions</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Together with local partners, we design culturally appropriate and sustainable programs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Implementation & Training</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We provide resources and training, empowering local teams to lead implementation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Monitor & Sustain</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ongoing evaluation and community ownership ensure long-term success and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Support a Program Today</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Your donation directly funds these life-changing programs. Choose a cause close to your heart and make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Donate Now
            </a>
            <a
              href="/impact"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              See Our Impact
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
