'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';

interface CoreValueHeading {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon_name: string;
  color_theme: string;
  display_order: number;
}

const getIconPath = (iconName: string) => {
  const icons: Record<string, string> = {
    'shield': 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    'heart': 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    'lightning': 'M13 10V3L4 14h7v7l9-11h-7z',
    'globe': 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    'users': 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    'check-circle': 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  };
  return icons[iconName] || icons['check-circle'];
};

const getColorClasses = (colorTheme: string) => {
  const colors: Record<string, { border: string; bg: string; text: string }> = {
    'primary': {
      border: 'border-primary',
      bg: 'bg-primary/10',
      text: 'text-primary'
    },
    'secondary-green': {
      border: 'border-secondary-green',
      bg: 'bg-secondary-green/10',
      text: 'text-secondary-green'
    },
    'secondary-blue': {
      border: 'border-secondary-blue',
      bg: 'bg-secondary-blue/10',
      text: 'text-secondary-blue'
    },
    'secondary-orange': {
      border: 'border-secondary-orange',
      bg: 'bg-secondary-orange/10',
      text: 'text-secondary-orange'
    }
  };
  return colors[colorTheme] || colors['primary'];
};

export default function EditableCoreValues() {
  const [heading, setHeading] = useState<CoreValueHeading | null>(null);
  const [values, setValues] = useState<CoreValue[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editHeading, setEditHeading] = useState<CoreValueHeading | null>(null);
  const [editValues, setEditValues] = useState<CoreValue[]>([]);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchCoreValues();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchCoreValues = async () => {
    const response = await fetch('/api/core-values');
    if (response.ok) {
      const data = await response.json();
      setHeading(data.heading);
      setValues(data.values);
      setEditHeading(data.heading);
      setEditValues(data.values);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditValues(values);
    setDeletedIds([]);
  };

  const handleSave = async () => {
    if (!editHeading || !editValues) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/core-values', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: editHeading,
          values: editValues,
          deletedIds: deletedIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setValues(data.values);
        setIsEditing(false);
        setDeletedIds([]);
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

  const updateValue = (index: number, field: keyof CoreValue, value: string | number) => {
    const newValues = [...editValues];
    newValues[index] = { ...newValues[index], [field]: value };
    setEditValues(newValues);
  };

  const addNewValue = () => {
    const newValue: CoreValue = {
      id: `new-${Date.now()}`,
      title: 'New Value',
      description: 'Enter description here',
      icon_name: 'check-circle',
      color_theme: 'primary',
      display_order: editValues.length + 1
    };
    setEditValues([...editValues, newValue]);
  };

  const deleteValue = (index: number) => {
    const valueToDelete = editValues[index];
    if (!valueToDelete.id.startsWith('new-')) {
      setDeletedIds([...deletedIds, valueToDelete.id]);
    }
    const newValues = editValues.filter((_, i) => i !== index);
    setEditValues(newValues);
  };

  if (!heading || !values.length) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displayValues = isEditing ? editValues : values;

  return (
    <section id="core-values" className="py-20 bg-white relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Core Values"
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

      <div className="mx-auto max-w-7xl px-6">
        {isEditing ? (
          <div className="mb-12 max-w-3xl mx-auto text-center">
            <input
              type="text"
              value={displayHeading.eyebrow}
              onChange={(e) => setEditHeading({ ...editHeading!, eyebrow: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-center"
              placeholder="Eyebrow"
            />
            <input
              type="text"
              value={displayHeading.title}
              onChange={(e) => setEditHeading({ ...editHeading!, title: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-2xl font-bold text-center"
              placeholder="Title"
            />
            <textarea
              value={displayHeading.subtitle}
              onChange={(e) => setEditHeading({ ...editHeading!, subtitle: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none text-center"
              rows={2}
              placeholder="Subtitle"
            />
          </div>
        ) : (
          <SectionHeading
            eyebrow={displayHeading.eyebrow}
            title={displayHeading.title}
            subtitle={displayHeading.subtitle}
          />
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayValues.map((value, index) => {
            const colors = getColorClasses(value.color_theme);
            return (
              <div key={value.id} className={`p-8 bg-gray-50 rounded-xl border-t-4 ${colors.border} relative`}>
                {isEditing && (
                  <button
                    onClick={() => deleteValue(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                    title="Delete this value"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center mb-4`}>
                  <svg className={`w-6 h-6 ${colors.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={getIconPath(value.icon_name)}
                    />
                  </svg>
                </div>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={value.title}
                      onChange={(e) => updateValue(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-3 text-xl font-bold"
                      placeholder="Title"
                    />
                    <textarea
                      value={value.description}
                      onChange={(e) => updateValue(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                      rows={4}
                      placeholder="Description"
                    />
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <select
                        value={value.icon_name}
                        onChange={(e) => updateValue(index, 'icon_name', e.target.value)}
                        className="px-3 py-2 border-2 border-primary rounded-lg text-sm"
                      >
                        <option value="shield">Shield</option>
                        <option value="heart">Heart</option>
                        <option value="lightning">Lightning</option>
                        <option value="globe">Globe</option>
                        <option value="users">Users</option>
                        <option value="check-circle">Check Circle</option>
                      </select>
                      <select
                        value={value.color_theme}
                        onChange={(e) => updateValue(index, 'color_theme', e.target.value)}
                        className="px-3 py-2 border-2 border-primary rounded-lg text-sm"
                      >
                        <option value="primary">Primary</option>
                        <option value="secondary-green">Green</option>
                        <option value="secondary-blue">Blue</option>
                        <option value="secondary-orange">Orange</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {isEditing && (
          <div className="mt-8 text-center">
            <button
              onClick={addNewValue}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Value
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
