'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';
import { useSiteLanguage } from '@/lib/useSiteLanguage';

interface GalleryCategory {
  id: string;
  category_id: string;
  label: string;
  display_order: number;
  label_km?: string | null;
}

interface GalleryItem {
  id: string;
  caption: string;
  category: string;
  image_url?: string;
  display_order: number;
  caption_km?: string | null;
}

function pickLocalized(
  isKhmer: boolean,
  en: string,
  km: string | null | undefined
): string {
  if (isKhmer && km?.trim()) return km;
  return en;
}

export default function EditableGallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [editingCategory, setEditingCategory] = useState<GalleryCategory | null>(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const language = useSiteLanguage();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchCategories();
    fetchItems();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchCategories = async () => {
    const response = await fetch('/api/gallery-categories');
    if (response.ok) {
      const data = await response.json();
      setCategories(data);
    }
  };

  const fetchItems = async () => {
    const response = await fetch('/api/gallery-items');
    if (response.ok) {
      const data = await response.json();
      setItems(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingItem(null);
    setEditingCategory(null);
    setIsAddingItem(false);
    setIsAddingCategory(false);
    setShowCategoryManager(false);
  };

  const handleEditItem = (item: GalleryItem) => {
    setEditingItem(item);
  };

  const handleAddNewItem = () => {
    const newItem: GalleryItem = {
      id: 'new',
      caption: '',
      caption_km: '',
      category: activeFilter !== 'all' ? activeFilter : categories.find(c => c.category_id !== 'all')?.category_id || 'education',
      image_url: '',
      display_order: items.length + 1,
    };
    setEditingItem(newItem);
    setIsAddingItem(true);
  };

  const handleSaveItem = async () => {
    if (!editingItem) return;

    setIsSaving(true);
    try {
      if (isAddingItem) {
        const response = await fetch('/api/gallery-items', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingItem),
        });

        if (response.ok) {
          const newItem = await response.json();
          setItems([...items, newItem]);
          setIsAddingItem(false);
        } else {
          alert('Failed to add gallery item');
        }
      } else {
        const response = await fetch('/api/gallery-items', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingItem),
        });

        if (response.ok) {
          const updatedItem = await response.json();
          setItems(items.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
        } else {
          alert('Failed to update gallery item');
        }
      }
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save gallery item');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this gallery item?')) return;

    try {
      const response = await fetch(`/api/gallery-items?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setItems(items.filter((item) => item.id !== id));
      } else {
        alert('Failed to delete gallery item');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete gallery item');
    }
  };

  const handleAddNewCategory = () => {
    const newCategory: GalleryCategory = {
      id: 'new',
      category_id: '',
      label: '',
      label_km: '',
      display_order: categories.length + 1,
    };
    setEditingCategory(newCategory);
    setIsAddingCategory(true);
  };

  const handleEditCategory = (category: GalleryCategory) => {
    setEditingCategory(category);
  };

  const handleSaveCategory = async () => {
    if (!editingCategory) return;

    setIsSaving(true);
    try {
      if (isAddingCategory) {
        const response = await fetch('/api/gallery-categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingCategory),
        });

        if (response.ok) {
          const newCategory = await response.json();
          setCategories([...categories, newCategory]);
          setIsAddingCategory(false);
        } else {
          alert('Failed to add category');
        }
      } else {
        const response = await fetch('/api/gallery-categories', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingCategory),
        });

        if (response.ok) {
          const updatedCategory = await response.json();
          setCategories(categories.map((cat) => (cat.id === updatedCategory.id ? updatedCategory : cat)));
        } else {
          alert('Failed to update category');
        }
      }
      setEditingCategory(null);
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save category');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string, category_id: string) => {
    if (category_id === 'all') {
      alert('Cannot delete the "All" category');
      return;
    }

    if (!confirm('Are you sure you want to delete this category? Items with this category will still exist.')) return;

    try {
      const response = await fetch(`/api/gallery-categories?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setCategories(categories.filter((cat) => cat.id !== id));
      } else {
        alert('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete category');
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!editingItem) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `gallery-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditingItem({ ...editingItem, image_url: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const filteredItems = activeFilter === "all" ? items : items.filter((item) => item.category === activeFilter);
  const isKhmer = language === 'km';

  return (
    <section className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Gallery"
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
            onClick={() => setShowCategoryManager(!showCategoryManager)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
          >
            {showCategoryManager ? 'Hide' : 'Manage'} Categories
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
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.category_id)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                activeFilter === filter.category_id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              } ${isKhmer && filter.label_km?.trim() ? "font-khmer" : ""}`}
            >
              {pickLocalized(isKhmer, filter.label, filter.label_km)}
            </button>
          ))}
        </div>

        {showCategoryManager && isEditing && (
          <div className="mb-8 bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold mb-4">Manage Categories</h3>
            <div className="space-y-2 mb-4">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center gap-2 bg-white p-3 rounded-lg">
                  <span className="flex-1 font-medium">
                    {cat.label}
                    {cat.label_km?.trim() ? (
                      <span className="text-gray-600 font-khmer block text-sm mt-0.5">{cat.label_km}</span>
                    ) : null}{" "}
                    ({cat.category_id})
                  </span>
                  <button
                    onClick={() => handleEditCategory(cat)}
                    className="px-3 py-1 bg-primary text-white rounded hover:bg-[#0d8a40] transition-all text-sm"
                  >
                    Edit
                  </button>
                  {cat.category_id !== 'all' && (
                    <button
                      onClick={() => handleDeleteCategory(cat.id, cat.category_id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-all text-sm"
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={handleAddNewCategory}
              className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold"
            >
              + Add New Category
            </button>
          </div>
        )}

        <div className="mb-8 text-center">
          <p className={`text-gray-600 ${isKhmer ? "font-khmer" : ""}`}>
            {isKhmer ? (
              <>
                បង្ហាញរូបថត <span className="font-semibold text-gray-900">{filteredItems.length}</span> សន្លឹក
              </>
            ) : (
              <>
                Showing <span className="font-semibold text-gray-900">{filteredItems.length}</span> photos
              </>
            )}
          </p>
        </div>

        {isEditing && (
          <div className="flex justify-center mb-8">
            <button
              onClick={handleAddNewItem}
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold shadow-lg"
            >
              + Add New Gallery Item
            </button>
          </div>
        )}

        <div className={`${isExpanded ? 'max-h-[600px] overflow-y-auto' : ''} transition-all`}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(isExpanded ? filteredItems : filteredItems.slice(0, 8)).map((item) => {
              const displayCaption = pickLocalized(isKhmer, item.caption, item.caption_km);
              const captionIsKhmer = isKhmer && !!item.caption_km?.trim();
              return (
              <div key={item.id} className="relative">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      onClick={() => handleEditItem(item)}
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
                      onClick={() => handleDeleteItem(item.id)}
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
                <button
                  className="group relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue w-full"
                >
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt={displayCaption}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary-green/20 group-hover:scale-110 transition-transform duration-300" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className={`absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity ${captionIsKhmer ? "font-khmer" : ""}`}>
                    {displayCaption}
                  </div>
                </button>
              </div>
            );
            })}
          </div>
        </div>

        {filteredItems.length > 8 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`px-8 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold shadow-lg ${isKhmer ? "font-khmer" : ""}`}
            >
              {isKhmer
                ? isExpanded
                  ? "មើលតិចជាង"
                  : `មើលបន្ថែម (${filteredItems.length - 8} ធាតុ)`
                : isExpanded
                  ? "View Less"
                  : `View More (${filteredItems.length - 8} more items)`}
            </button>
          </div>
        )}
      </div>

      {/* Edit Gallery Item Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-6">
                {isAddingItem ? 'Add New Gallery Item' : 'Edit Gallery Item'}
              </h3>

            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Optional Khmer caption: when the site language is Khmer, it is shown when filled; otherwise English is used.
              </p>
              <div>
                <label className="block text-sm font-semibold mb-2">Caption (English)</label>
                <input
                  type="text"
                  value={editingItem.caption}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Students in newly built classroom"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Caption (Khmer)</label>
                <input
                  type="text"
                  value={editingItem.caption_km ?? ""}
                  onChange={(e) => setEditingItem({ ...editingItem, caption_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  placeholder="ឧ. សិស្សនៅថ្នាក់រៀនថ្មី"
                  lang="km"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Category</label>
                <select
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                >
                  {categories.filter(c => c.category_id !== 'all').map((cat) => (
                    <option key={cat.id} value={cat.category_id}>
                      {pickLocalized(isKhmer, cat.label, cat.label_km)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Gallery Image</label>
                {editingItem.image_url && (
                  <div className="mb-3 relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={editingItem.image_url}
                      alt="Gallery preview"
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
                    value={editingItem.image_url || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, image_url: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                    placeholder="Or paste image URL"
                  />
                </div>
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
                  setIsAddingItem(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveItem}
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                disabled={isSaving || !editingItem.caption}
              >
                {isSaving ? 'Saving...' : isAddingItem ? 'Add Item' : 'Save Changes'}
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Edit Category Modal */}
      {editingCategory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-md w-full my-8 p-6">
            <h3 className="text-2xl font-bold mb-6">
              {isAddingCategory ? 'Add New Category' : 'Edit Category'}
            </h3>

            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Optional Khmer label: when the site language is Khmer, it is shown when filled; otherwise English is used.
              </p>
              <div>
                <label className="block text-sm font-semibold mb-2">Category ID</label>
                <input
                  type="text"
                  value={editingCategory.category_id}
                  onChange={(e) => setEditingCategory({ ...editingCategory, category_id: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., technology"
                  disabled={!isAddingCategory}
                />
                {!isAddingCategory && (
                  <p className="text-xs text-gray-500 mt-1">Category ID cannot be changed</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Label (English)</label>
                <input 
                  type="text"
                  value={editingCategory.label}
                  onChange={(e) => setEditingCategory({ ...editingCategory, label: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="e.g., Technology"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Label (Khmer)</label>
                <input
                  type="text"
                  value={editingCategory.label_km ?? ""}
                  onChange={(e) => setEditingCategory({ ...editingCategory, label_km: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                  placeholder="ឧ. បច្ចេកវិទ្យា"
                  lang="km"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Display Order</label>
                <input
                  type="number"
                  value={editingCategory.display_order}
                  onChange={(e) => setEditingCategory({ ...editingCategory, display_order: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  placeholder="1, 2, 3..."
                />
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
                disabled={isSaving || !editingCategory.category_id || !editingCategory.label}
              >
                {isSaving ? 'Saving...' : isAddingCategory ? 'Add Category' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
