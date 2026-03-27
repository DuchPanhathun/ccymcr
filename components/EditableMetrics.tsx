'use client';

import { useState, useEffect, type ReactElement } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import MetricCounter from './MetricCounter';

interface Metric {
  id: string;
  value: string;
  suffix?: string;
  label: string;
  label_km?: string;
  icon_name: string;
  display_order: number;
}

const iconMap: Record<string, ReactElement> = {
  users: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  ),
  document: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  ),
  globe: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ),
  heart: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  ),
};

export default function EditableMetrics() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingMetrics, setEditingMetrics] = useState<Metric[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchMetrics();
    checkAuth();

    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };
    
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchMetrics = async () => {
    const response = await fetch('/api/metrics');
    if (response.ok) {
      const data = await response.json();
      setMetrics(data);
      setEditingMetrics(data);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingMetrics(metrics);
  };

  const handleSave = async (metric: Metric) => {
    setSavingId(metric.id);
    try {
      const response = await fetch('/api/metrics', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metric),
      });

      if (response.ok) {
        const updatedMetric = await response.json();
        setMetrics((prev) =>
          prev.map((m) => (m.id === updatedMetric.id ? updatedMetric : m))
        );
      } else {
        alert('Failed to save changes');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save changes');
    } finally {
      setSavingId(null);
    }
  };

  const handleMetricChange = (id: string, field: keyof Metric, value: string) => {
    setEditingMetrics((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const displayMetrics = isEditing ? editingMetrics : metrics;

  return (
    <section className="py-20 bg-gray-50 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Metrics"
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
            Cancel
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setMetrics(editingMetrics);
            }}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
          >
            Done
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {displayMetrics.map((metric) => (
            <div key={metric.id} className="relative">
              {isEditing ? (
                <div className="bg-white p-4 rounded-lg shadow-md border-2 border-primary">
                  <div className="mb-3 pb-3 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-700 mb-2">🇺🇸 English</p>
                    <input
                      type="text"
                      value={metric.value}
                      onChange={(e) => handleMetricChange(metric.id, 'value', e.target.value)}
                      className="w-full mb-2 px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="Value"
                    />
                    <input
                      type="text"
                      value={metric.suffix || ''}
                      onChange={(e) => handleMetricChange(metric.id, 'suffix', e.target.value)}
                      className="w-full mb-2 px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="Suffix (e.g., +)"
                    />
                    <input
                      type="text"
                      value={metric.label}
                      onChange={(e) => handleMetricChange(metric.id, 'label', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="Label (English)"
                    />
                  </div>
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-700 mb-2">🇰🇭 Khmer</p>
                    <input
                      type="text"
                      value={metric.label_km || ''}
                      onChange={(e) => handleMetricChange(metric.id, 'label_km', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="ស្លាក (ភាសាខ្មែរ)"
                    />
                  </div>
                  <button
                    onClick={() => handleSave(metric)}
                    disabled={savingId === metric.id}
                    className="w-full px-3 py-1 bg-primary text-white rounded text-sm hover:bg-[#0d8a40] transition-all disabled:opacity-50"
                  >
                    {savingId === metric.id ? 'Saving...' : 'Save'}
                  </button>
                  <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 text-center">
                    Icon: {metric.icon_name}
                  </div>
                </div>
              ) : (
                <MetricCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  label={language === "km" && metric.label_km ? metric.label_km : metric.label}
                  icon={iconMap[metric.icon_name] || iconMap.users}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
