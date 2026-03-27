"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from '@supabase/ssr';
import EditableHero from "@/components/EditableHero";
import EditableProgramsApproach from "@/components/EditableProgramsApproach";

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
      goal: '',
      priority_activities: '',
      image: '',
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
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        alert('Failed to upload image');
        return;
      }

      const { data } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      if (editingProgram) {
        setEditingProgram({ ...editingProgram, image: data.publicUrl });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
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

  return (
    <>
      <EditableHero
        variant="centered"
        page="programs"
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
              onClick={handleAddNew}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
            >
              Add New Program
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
            >
              Done
            </button>
          </div>
        )}

        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="w-80 flex-shrink-0">
              <div className="bg-gray-50 rounded-lg p-4 sticky top-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 px-3">Programs</h2>
                <nav className="space-y-1">
                  {programs.map((program) => (
                    <div key={program.id} className="relative group/item">
                      <button
                        onClick={() => setSelectedProgramId(program.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                          selectedProgramId === program.id
                            ? "bg-primary text-white shadow-md"
                            : "text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="flex-1">{program.title}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            selectedProgramId === program.id
                              ? "bg-white/20 text-white"
                              : "bg-primary/10 text-primary"
                          }`}>
                            {program.badge}
                          </span>
                        </div>
                      </button>
                      {isEditing && (
                        <div className="absolute -top-1 -right-1 flex gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditProgram(program)}
                            className="p-1.5 bg-primary text-white rounded-full shadow-lg hover:bg-[#0d8a40] transition-all"
                            title="Edit"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                            className="p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
                            title="Delete"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  ))}
                </nav>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1">
              {selectedProgram ? (
                <div className="bg-white rounded-lg border-2 border-gray-200 p-8">
                  {/* Program Title */}
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {selectedProgram.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      {selectedProgram.countries !== undefined && selectedProgram.countries > 0 && (
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>{selectedProgram.countries} Countries</span>
                        </div>
                      )}
                      {selectedProgram.beneficiaries && (
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          <span>{selectedProgram.beneficiaries}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Program Image */}
                  {selectedProgram.image && (
                    <div className="mb-6">
                      <div className="relative w-full h-64 rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={selectedProgram.image}
                          alt={selectedProgram.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Program Detail Section */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Program Detail
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedProgram.description}
                      </p>
                    </div>

                    {selectedProgram.goal && (
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Goal:</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {selectedProgram.goal}
                        </p>
                      </div>
                    )}

                    {selectedProgram.priority_activities && (
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          Priority Activity Clusters:
                        </h3>
                        <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                          {selectedProgram.priority_activities}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
                  <svg
                    className="w-16 h-16 text-gray-400 mx-auto mb-4"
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
                  <p className="text-gray-600 font-semibold">Select a program to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {editingProgram && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[95vh] overflow-y-auto p-6">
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

              <div>
                <label className="block text-sm font-semibold mb-2">Goal</label>
                <textarea
                  value={editingProgram.goal || ''}
                  onChange={(e) => setEditingProgram({ ...editingProgram, goal: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="Program Goal"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Priority Activity Clusters</label>
                <textarea
                  value={editingProgram.priority_activities || ''}
                  onChange={(e) => setEditingProgram({ ...editingProgram, priority_activities: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={6}
                  placeholder="Priority Activity Clusters (one per line)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Program Image</label>
                <div className="space-y-3">
                  {editingProgram.image && (
                    <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-gray-200">
                      <img
                        src={editingProgram.image}
                        alt="Program preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => setEditingProgram({ ...editingProgram, image: '' })}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                        title="Remove image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={editingProgram.image || ''}
                        onChange={(e) => setEditingProgram({ ...editingProgram, image: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        placeholder="Image URL"
                      />
                    </div>
                    <div className="flex-shrink-0">
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImageUpload(file);
                          }}
                          className="hidden"
                          disabled={isUploadingImage}
                        />
                        <div className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50 flex items-center gap-2">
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
                  </div>
                  <p className="text-xs text-gray-500">Upload an image or paste an image URL</p>
                </div>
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
                  onChange={(e) => setEditingProgram({ ...editingProgram, badge_color: e.target.value as Program['badge_color'] })}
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

      <EditableProgramsApproach />
    </>
  );
}
