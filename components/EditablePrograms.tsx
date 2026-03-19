'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Card from './Card';
import SectionHeading from './SectionHeading';
import Link from 'next/link';

interface Program {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: "primary" | "orange" | "blue" | "red" | "green";
  link: string;
  footer_text?: string;
  display_order: number;
  category?: string;
  countries?: number;
  beneficiaries?: string;
}

const badgeColorOptions = [
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
  { value: 'primary', label: 'Primary' },
  { value: 'orange', label: 'Orange' },
  { value: 'red', label: 'Red' },
];

const categoryOptions = [
  { value: 'education', label: 'Education' },
  { value: 'health', label: 'Healthcare' },
  { value: 'water', label: 'Water & Sanitation' },
  { value: 'economic', label: 'Economic Development' },
  { value: 'relief', label: 'Emergency Relief' },
  { value: 'environment', label: 'Environment' },
  { value: 'other', label: 'Other' },
];

export default function EditablePrograms() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // fetchPrograms and checkAuth are stable here; suppress exhaustive-deps warning
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchPrograms();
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

  return (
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
        <SectionHeading
          eyebrow="Our Programs"
          title="Making a Difference Worldwide"
          subtitle="We focus on sustainable, community-driven initiatives that address the root causes of poverty and inequality."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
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
                badgeColor={program.badge_color}
                link={program.link}
                footer={
                  program.footer_text ? (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{program.footer_text}</span>
                    </div>
                  ) : undefined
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

        <div className="text-center mt-12">
          <Link
            href="/programs"
            className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            View All Programs
          </Link>
        </div>
      </div>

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
                <label className="block text-sm font-semibold mb-2">Link</label>
                <input
                  type="text"
                  value={editingProgram.link}
                  onChange={(e) => setEditingProgram({ ...editingProgram, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="/programs/..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Footer Text (Optional)</label>
                <input
                  type="text"
                  value={editingProgram.footer_text || ''}
                  onChange={(e) => setEditingProgram({ ...editingProgram, footer_text: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., 15 Countries"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Category</label>
                <select
                  value={editingProgram.category || 'other'}
                  onChange={(e) => setEditingProgram({ ...editingProgram, category: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                >
                  {categoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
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
    </section>
  );
}
