'use client';

import { useState, useEffect, type ReactElement } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';
import MetricCounter from './MetricCounter';

interface MetricsHeading {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  is_visible?: boolean;
}

interface TopMetric {
  id: string;
  value: string;
  suffix?: string;
  label: string;
  icon_name: string;
  display_order: number;
}

interface DetailCard {
  id: string;
  value: string;
  title: string;
  description: string;
  color_theme: string;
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

const IMPACT_SECTION_VISIBILITY_EVENT = 'ccymcr-impact-section-visibility';

function broadcastImpactSectionNavVisible(isVisible: boolean) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(IMPACT_SECTION_VISIBILITY_EVENT, { detail: { visible: isVisible } })
  );
}

const getColorClasses = (colorTheme: string) => {
  const colors: Record<string, { gradient: string; border: string; text: string }> = {
    'primary': {
      gradient: 'bg-gradient-to-br from-primary/5 to-primary/10',
      border: 'border-primary/20',
      text: 'text-primary'
    },
    'secondary-blue': {
      gradient: 'bg-gradient-to-br from-secondary-blue/5 to-secondary-blue/10',
      border: 'border-secondary-blue/20',
      text: 'text-secondary-blue'
    },
    'secondary-green': {
      gradient: 'bg-gradient-to-br from-secondary-green/5 to-secondary-green/10',
      border: 'border-secondary-green/20',
      text: 'text-secondary-green'
    },
    'secondary-orange': {
      gradient: 'bg-gradient-to-br from-secondary-orange/5 to-secondary-orange/10',
      border: 'border-secondary-orange/20',
      text: 'text-secondary-orange'
    }
  };
  return colors[colorTheme] || colors['primary'];
};

export default function EditableImpactMetrics() {
  const [heading, setHeading] = useState<MetricsHeading | null>(null);
  const [topMetrics, setTopMetrics] = useState<TopMetric[]>([]);
  const [detailCards, setDetailCards] = useState<DetailCard[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTogglingVisibility, setIsTogglingVisibility] = useState(false);
  const [editHeading, setEditHeading] = useState<MetricsHeading | null>(null);
  const [editTopMetrics, setEditTopMetrics] = useState<TopMetric[]>([]);
  const [editDetailCards, setEditDetailCards] = useState<DetailCard[]>([]);
  const [deletedTopMetricIds, setDeletedTopMetricIds] = useState<string[]>([]);
  const [deletedDetailCardIds, setDeletedDetailCardIds] = useState<string[]>([]);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!cancelled) {
          setIsAuthenticated(!!user);
        }
      } catch {
        if (!cancelled) {
          setIsAuthenticated(false);
        }
      }

      if (cancelled) return;

      const response = await fetch('/api/impact-metrics');
      if (!cancelled && response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setTopMetrics(data.topMetrics);
        setDetailCards(data.detailCards);
        setEditHeading(data.heading);
        setEditTopMetrics(data.topMetrics);
        setEditDetailCards(data.detailCards);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot mount: resolve session then load CMS data
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditTopMetrics(topMetrics);
    setEditDetailCards(detailCards);
    setDeletedTopMetricIds([]);
    setDeletedDetailCardIds([]);
  };

  const toggleSectionVisibility = async () => {
    if (!heading) return;
    const nextVisible = heading.is_visible === false;
    setIsTogglingVisibility(true);
    try {
      const response = await fetch('/api/impact-metrics', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: heading.id,
          is_visible: nextVisible,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setEditHeading((prev) =>
          prev ? { ...prev, is_visible: data.heading.is_visible } : prev
        );
        broadcastImpactSectionNavVisible(data.heading.is_visible !== false);
      } else {
        alert('Failed to update visibility');
      }
    } catch (e) {
      console.error(e);
      alert('Failed to update visibility');
    } finally {
      setIsTogglingVisibility(false);
    }
  };

  const handleSave = async () => {
    if (!editHeading) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/impact-metrics', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: {
            ...editHeading,
            is_visible: editHeading.is_visible !== false,
          },
          topMetrics: editTopMetrics,
          detailCards: editDetailCards,
          deletedTopMetricIds,
          deletedDetailCardIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setTopMetrics(data.topMetrics);
        setDetailCards(data.detailCards);
        setIsEditing(false);
        setDeletedTopMetricIds([]);
        setDeletedDetailCardIds([]);
        broadcastImpactSectionNavVisible(data.heading.is_visible !== false);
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

  const updateTopMetric = (index: number, field: keyof TopMetric, value: string | number) => {
    const newMetrics = [...editTopMetrics];
    newMetrics[index] = { ...newMetrics[index], [field]: value };
    setEditTopMetrics(newMetrics);
  };

  const addNewTopMetric = () => {
    const newMetric: TopMetric = {
      id: `new-${Date.now()}`,
      value: '0',
      suffix: '',
      label: 'New Metric',
      icon_name: 'users',
      display_order: editTopMetrics.length + 1
    };
    setEditTopMetrics([...editTopMetrics, newMetric]);
  };

  const deleteTopMetric = (index: number) => {
    const metricToDelete = editTopMetrics[index];
    if (!metricToDelete.id.startsWith('new-')) {
      setDeletedTopMetricIds([...deletedTopMetricIds, metricToDelete.id]);
    }
    setEditTopMetrics(editTopMetrics.filter((_, i) => i !== index));
  };

  const updateDetailCard = (index: number, field: keyof DetailCard, value: string | number) => {
    const newCards = [...editDetailCards];
    newCards[index] = { ...newCards[index], [field]: value };
    setEditDetailCards(newCards);
  };

  const addNewDetailCard = () => {
    const newCard: DetailCard = {
      id: `new-${Date.now()}`,
      value: '0',
      title: 'New Impact Card',
      description: 'Description here',
      color_theme: 'primary',
      display_order: editDetailCards.length + 1
    };
    setEditDetailCards([...editDetailCards, newCard]);
  };

  const deleteDetailCard = (index: number) => {
    const cardToDelete = editDetailCards[index];
    if (!cardToDelete.id.startsWith('new-')) {
      setDeletedDetailCardIds([...deletedDetailCardIds, cardToDelete.id]);
    }
    setEditDetailCards(editDetailCards.filter((_, i) => i !== index));
  };

  if (!heading || !topMetrics.length || !detailCards.length) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  if (heading.is_visible === false && !isAuthenticated) {
    return null;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displayTopMetrics = isEditing ? editTopMetrics : topMetrics;
  const displayDetailCards = isEditing ? editDetailCards : detailCards;

  const sectionHiddenFromPublic = heading.is_visible === false;

  return (
    <section id="our-impact" className="bg-white relative group">
      {sectionHiddenFromPublic && isAuthenticated && (
        <div
          className="bg-amber-50 border-b border-amber-200 text-amber-950 text-sm text-center py-2.5 px-4"
          role="status"
        >
          This impact section is hidden from visitors. Use the eye icon to show it again.
        </div>
      )}

      {isAuthenticated && (
        <div
          className={`absolute right-4 z-10 flex gap-2 items-center ${
            sectionHiddenFromPublic ? 'top-14 opacity-100' : 'top-4 opacity-0 group-hover:opacity-100'
          } transition-opacity`}
        >
          <button
            type="button"
            onClick={toggleSectionVisibility}
            disabled={isTogglingVisibility || isSaving}
            className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all disabled:opacity-50"
            title={
              sectionHiddenFromPublic
                ? 'Show section to visitors'
                : 'Hide section from visitors'
            }
            aria-pressed={sectionHiddenFromPublic}
          >
            {sectionHiddenFromPublic ? (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                />
              </svg>
            )}
          </button>
          {!isEditing ? (
            <button
              type="button"
              onClick={handleEdit}
              className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all"
              title="Edit Impact Metrics"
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
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all shadow-lg"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all disabled:opacity-50 shadow-lg"
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </>
          )}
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
            align='middle'
            eyebrow={displayHeading.eyebrow}
            title={displayHeading.title}
            subtitle={displayHeading.subtitle}
          />
        )}

        {/* Top Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {displayTopMetrics.map((metric, index) => (
            <div key={metric.id} className="relative">
              {isEditing && (
                <button
                  onClick={() => deleteTopMetric(index)}
                  className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                  title="Delete this metric"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              {isEditing ? (
                <div className="bg-white p-4 rounded-lg shadow-md border-2 border-primary">
                  <input
                    type="text"
                    value={metric.value}
                    onChange={(e) => updateTopMetric(index, 'value', e.target.value)}
                    className="w-full mb-2 px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Value"
                  />
                  <input
                    type="text"
                    value={metric.suffix || ''}
                    onChange={(e) => updateTopMetric(index, 'suffix', e.target.value)}
                    className="w-full mb-2 px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Suffix"
                  />
                  <input
                    type="text"
                    value={metric.label}
                    onChange={(e) => updateTopMetric(index, 'label', e.target.value)}
                    className="w-full mb-2 px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Label"
                  />
                  <select
                    value={metric.icon_name}
                    onChange={(e) => updateTopMetric(index, 'icon_name', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="users">Users</option>
                    <option value="document">Document</option>
                    <option value="globe">Globe</option>
                    <option value="heart">Heart</option>
                  </select>
                </div>
              ) : (
                <MetricCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  label={metric.label}
                  icon={iconMap[metric.icon_name] || iconMap.users}
                />
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <div className="mb-12 text-center">
            <button
              onClick={addNewTopMetric}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Top Metric
            </button>
          </div>
        )}

        {/* Detail Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {displayDetailCards.map((card, index) => {
            const colors = getColorClasses(card.color_theme);
            return (
              <div key={card.id} className={`p-8 ${colors.gradient} rounded-xl border ${colors.border} relative`}>
                {isEditing && (
                  <button
                    onClick={() => deleteDetailCard(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete this card"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={card.value}
                      onChange={(e) => updateDetailCard(index, 'value', e.target.value)}
                      className="w-full mb-2 px-3 py-2 border-2 border-primary rounded-lg text-2xl font-extrabold"
                      placeholder="Value"
                    />
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => updateDetailCard(index, 'title', e.target.value)}
                      className="w-full mb-2 px-3 py-2 border-2 border-primary rounded-lg text-lg font-semibold"
                      placeholder="Title"
                    />
                    <textarea
                      value={card.description}
                      onChange={(e) => updateDetailCard(index, 'description', e.target.value)}
                      className="w-full mb-2 px-3 py-2 border-2 border-primary rounded-lg resize-none text-sm"
                      rows={3}
                      placeholder="Description"
                    />
                    <select
                      value={card.color_theme}
                      onChange={(e) => updateDetailCard(index, 'color_theme', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg text-sm"
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary-blue">Blue</option>
                      <option value="secondary-green">Green</option>
                      <option value="secondary-orange">Orange</option>
                    </select>
                  </>
                ) : (
                  <>
                    <div className={`text-4xl font-extrabold ${colors.text} mb-2`}>{card.value}</div>
                    <div className="text-lg font-semibold text-gray-900 mb-2">{card.title}</div>
                    <p className="text-gray-600 text-sm">{card.description}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {isEditing && (
          <div className="mt-8 text-center">
            <button
              onClick={addNewDetailCard}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Detail Card
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
