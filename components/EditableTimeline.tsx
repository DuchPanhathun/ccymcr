'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';

interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  display_order: number;
}

const emptyMilestone: Omit<TimelineMilestone, 'id'> = {
  year: '',
  title: '',
  description: '',
  display_order: 0,
};

export default function EditableTimeline() {
  const [milestones, setMilestones] = useState<TimelineMilestone[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<TimelineMilestone>>({});
  const [isSaving, setIsSaving] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchMilestones();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchMilestones = async () => {
    const response = await fetch('/api/timeline');
    if (response.ok) {
      const data = await response.json();
      setMilestones(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingMilestoneId(null);
    setEditForm({});
  };

  const handleEditMilestone = (milestone: TimelineMilestone) => {
    setEditingMilestoneId(milestone.id);
    setEditForm(milestone);
  };

  const handleAddNew = () => {
    const maxOrder = milestones.length > 0 ? Math.max(...milestones.map(m => m.display_order)) : 0;
    setEditingMilestoneId('new');
    setEditForm({ ...emptyMilestone, display_order: maxOrder + 1 });
  };

  const handleSaveMilestone = async () => {
    if (!editForm.year || !editForm.title || !editForm.description) {
      alert('Please fill in all required fields (year, title, description)');
      return;
    }

    setIsSaving(true);
    try {
      if (editingMilestoneId === 'new') {
        const response = await fetch('/api/timeline', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editForm),
        });

        if (response.ok) {
          await fetchMilestones();
          setEditingMilestoneId(null);
          setEditForm({});
        } else {
          alert('Failed to add milestone');
        }
      } else {
        const response = await fetch('/api/timeline', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...editForm, id: editingMilestoneId }),
        });

        if (response.ok) {
          await fetchMilestones();
          setEditingMilestoneId(null);
          setEditForm({});
        } else {
          alert('Failed to update milestone');
        }
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMilestone = async (id: string) => {
    if (!confirm('Are you sure you want to delete this milestone?')) {
      return;
    }

    try {
      const response = await fetch(`/api/timeline?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchMilestones();
      } else {
        alert('Failed to delete milestone');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete milestone');
    }
  };

  const handleCancelEdit = () => {
    setEditingMilestoneId(null);
    setEditForm({});
  };

  return (
    <section id="timeline" className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Timeline Section"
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
            Add Milestone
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
        <SectionHeading
          eyebrow="Timeline"
          title="Our Journey"
          subtitle="Key milestones in our mission to create lasting change."
        />
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="flex gap-6 relative group/item">
                {isEditing && (
                  <div className="absolute -left-2 top-0 flex gap-2 opacity-0 group-hover/item:opacity-100 transition-opacity z-10">
                    <button
                      onClick={() => handleEditMilestone(milestone)}
                      className="p-1.5 bg-white rounded-full shadow-lg hover:bg-gray-100 border border-gray-200"
                      title="Edit"
                    >
                      <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteMilestone(milestone.id)}
                      className="p-1.5 bg-red-500 rounded-full shadow-lg hover:bg-red-600"
                      title="Delete"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                )}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center flex-shrink-0">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && <div className="w-0.5 h-full bg-primary/20 mt-2" />}
                </div>
                <div className="pb-8 flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editingMilestoneId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {editingMilestoneId === 'new' ? 'Add New Milestone' : 'Edit Milestone'}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Year *</label>
                  <input
                    type="text"
                    value={editForm.year || ''}
                    onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={editForm.title || ''}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Major Achievement"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={editForm.description || ''}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                    rows={3}
                    placeholder="Brief description of the milestone..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                  <input
                    type="number"
                    value={editForm.display_order || 0}
                    onChange={(e) => setEditForm({ ...editForm, display_order: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCancelEdit}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveMilestone}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
