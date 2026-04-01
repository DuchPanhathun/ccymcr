'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useSiteLanguage } from '@/lib/useSiteLanguage';
import SectionHeading from './SectionHeading';

interface PressItem {
  id: string;
  outlet: string;
  title: string;
  date: string;
  link: string;
  display_order: number;
  outlet_km?: string | null;
  title_km?: string | null;
  date_km?: string | null;
}

export default function EditablePressItems() {
  const [pressItems, setPressItems] = useState<PressItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingItem, setEditingItem] = useState<PressItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const language = useSiteLanguage();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchPressItems();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchPressItems = async () => {
    const response = await fetch('/api/press');
    if (response.ok) {
      const data = await response.json();
      setPressItems(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingItem(null);
    setIsAdding(false);
  };

  const handleEditItem = (item: PressItem) => {
    setEditingItem(item);
  };

  const handleAddNew = () => {
    const newItem: PressItem = {
      id: 'new',
      outlet: '',
      title: '',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      link: '#',
      display_order: pressItems.length + 1,
      outlet_km: '',
      title_km: '',
      date_km: '',
    };
    setEditingItem(newItem);
    setIsAdding(true);
  };

  const handleSaveItem = async () => {
    if (!editingItem) return;

    setIsSaving(true);
    try {
      if (isAdding) {
        const response = await fetch('/api/press', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingItem),
        });

        if (response.ok) {
          const newItem = await response.json();
          setPressItems([...pressItems, newItem]);
          setIsAdding(false);
        } else {
          alert('Failed to add press item');
        }
      } else {
        const response = await fetch('/api/press', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingItem),
        });

        if (response.ok) {
          const updatedItem = await response.json();
          setPressItems(pressItems.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
        } else {
          alert('Failed to update press item');
        }
      }
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save press item');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this press item?')) return;

    try {
      const response = await fetch(`/api/press?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setPressItems(pressItems.filter((item) => item.id !== id));
      } else {
        alert('Failed to delete press item');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete press item');
    }
  };

  const isKhmer = language === "km";

  return (
    <section className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Press Items"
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
        <SectionHeading align="middle" eyebrow={isKhmer ? 'នៅសារព័ត៌មាន' : 'In Press'} title={isKhmer ? 'នៅក្នុងសារព័ត៌មាន' : 'In the Press'} subtitle={isKhmer ? 'ការចុះផ្សាយព័ត៌មាន និងសេចក្តីប្រកាសព័ត៌មានថ្មីៗរបស់សារព័ត៌មាន។' : 'Recent media coverage and press releases.'} />
        
        {isEditing && (
          <div className="flex justify-center mb-8">
            <button
              onClick={handleAddNew}
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold shadow-lg"
            >
              + Add New Press Item
            </button>
          </div>
        )}

        <div className="max-w-4xl mx-auto space-y-6">
          {pressItems.map((press) => (
            <div key={press.id} className="relative">
              {isEditing && (
                <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                  <button
                    onClick={() => handleEditItem(press)}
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
                    onClick={() => handleDeleteItem(press.id)}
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
              <a
                href={press.link}
                className="block p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-primary mb-2 block">
                      {isKhmer && press.outlet_km?.trim() ? press.outlet_km : press.outlet}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {isKhmer && press.title_km?.trim() ? press.title_km : press.title}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {isKhmer && press.date_km?.trim() ? press.date_km : press.date}
                    </span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6">
            <h3 className="text-2xl font-bold mb-6">
              {isAdding ? 'Add New Press Item' : 'Edit Press Item'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Media Outlet</label>
                <input
                  type="text"
                  value={editingItem.outlet}
                  onChange={(e) => setEditingItem({ ...editingItem, outlet: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Global Development Journal"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <textarea
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="Article headline..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Media outlet (Khmer)</label>
                <input
                  type="text"
                  value={editingItem.outlet_km ?? ''}
                  onChange={(e) => setEditingItem({ ...editingItem, outlet_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="ឧ. ឈ្មោះសារព័ត៌មាន"
                  lang="km"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Title (Khmer)</label>
                <textarea
                  value={editingItem.title_km ?? ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  rows={3}
                  placeholder="ចំណងជើងជាភាសាខ្មែរ..."
                  lang="km"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Date</label>
                  <input
                    type="text"
                    value={editingItem.date}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., March 2026"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Link</label>
                  <input
                    type="text"
                    value={editingItem.link}
                    onChange={(e) => setEditingItem({ ...editingItem, link: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="URL or #"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Date (Khmer)</label>
                <input
                  type="text"
                  value={editingItem.date_km ?? ''}
                  onChange={(e) => setEditingItem({ ...editingItem, date_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="ឧ. មីនា ២០២៦"
                  lang="km"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Display Order</label>
                <input
                  type="number"
                  value={editingItem.display_order}
                  onChange={(e) => setEditingItem({ ...editingItem, display_order: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="1, 2, 3..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setEditingItem(null);
                  setIsAdding(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveItem}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingItem.outlet || !editingItem.title}
              >
                {isSaving ? 'Saving...' : isAdding ? 'Add Item' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
