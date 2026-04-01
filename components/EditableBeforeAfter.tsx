'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useImpactSectionVisibleToPublic } from '@/lib/impactSectionVisibility';
import SectionHeading from './SectionHeading';
import Card from './Card';

interface BeforeAfterHeading {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

interface BeforeAfterCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  badge_color: "primary" | "orange" | "blue" | "red" | "green";
  display_order: number;
}

interface ImpactCta {
  id: string;
  title: string;
  description: string;
  primary_button_text: string;
  primary_button_href: string;
  secondary_button_text: string;
  secondary_button_href: string;
}

export default function EditableBeforeAfter() {
  const [heading, setHeading] = useState<BeforeAfterHeading | null>(null);
  const [cards, setCards] = useState<BeforeAfterCard[]>([]);
  const [cta, setCta] = useState<ImpactCta | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editHeading, setEditHeading] = useState<BeforeAfterHeading | null>(null);
  const [editCards, setEditCards] = useState<BeforeAfterCard[]>([]);
  const [editCta, setEditCta] = useState<ImpactCta | null>(null);
  const [deletedCardIds, setDeletedCardIds] = useState<string[]>([]);
  const impactVisibleToPublic = useImpactSectionVisibleToPublic();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchContent();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchContent = async () => {
    const response = await fetch('/api/before-after');
    if (response.ok) {
      const data = await response.json();
      setHeading(data.heading);
      setCards(data.cards);
      setCta(data.cta);
      setEditHeading(data.heading);
      setEditCards(data.cards);
      setEditCta(data.cta);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditCards(cards);
    setEditCta(cta);
    setDeletedCardIds([]);
  };

  const handleSave = async () => {
    if (!editHeading || !editCta) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/before-after', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: editHeading,
          cards: editCards,
          cta: editCta,
          deletedCardIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setCards(data.cards);
        setCta(data.cta);
        setIsEditing(false);
        setDeletedCardIds([]);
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

  const updateCard = (index: number, field: keyof BeforeAfterCard, value: string | number) => {
    const newCards = [...editCards];
    newCards[index] = { ...newCards[index], [field]: value };
    setEditCards(newCards);
  };

  const addNewCard = () => {
    const newCard: BeforeAfterCard = {
      id: `new-${Date.now()}`,
      title: 'New Project',
      description: 'Description of transformation',
      badge: '2020 → 2025',
      badge_color: 'green',
      display_order: editCards.length + 1
    };
    setEditCards([...editCards, newCard]);
  };

  const deleteCard = (index: number) => {
    const cardToDelete = editCards[index];
    if (!cardToDelete.id.startsWith('new-')) {
      setDeletedCardIds([...deletedCardIds, cardToDelete.id]);
    }
    setEditCards(editCards.filter((_, i) => i !== index));
  };

  if (!heading || !cards.length || !cta) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  if (impactVisibleToPublic === null && !isAuthenticated) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }
  if (impactVisibleToPublic === false && !isAuthenticated) {
    return null;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displayCards = isEditing ? editCards : cards;
  const displayCta = isEditing ? editCta! : cta;

  return (
    <>
      <section className="py-20 bg-white relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Before & After Section"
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

          <div className="grid md:grid-cols-2 gap-8">
            {displayCards.map((card, index) => (
              <div key={card.id} className="relative">
                {isEditing && (
                  <button
                    onClick={() => deleteCard(index)}
                    className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete this card"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                {isEditing ? (
                  <div className="p-6 bg-white rounded-xl border-2 border-primary shadow-md">
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => updateCard(index, 'title', e.target.value)}
                      className="w-full mb-3 px-3 py-2 border-2 border-primary rounded-lg text-xl font-bold"
                      placeholder="Title"
                    />
                    <textarea
                      value={card.description}
                      onChange={(e) => updateCard(index, 'description', e.target.value)}
                      className="w-full mb-3 px-3 py-2 border-2 border-primary rounded-lg resize-none"
                      rows={3}
                      placeholder="Description"
                    />
                    <input
                      type="text"
                      value={card.badge}
                      onChange={(e) => updateCard(index, 'badge', e.target.value)}
                      className="w-full mb-3 px-3 py-2 border-2 border-primary rounded-lg"
                      placeholder="Badge (e.g., 2020 → 2025)"
                    />
                    <select
                      value={card.badge_color}
                      onChange={(e) => updateCard(index, 'badge_color', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg"
                    >
                      <option value="primary">Primary</option>
                      <option value="green">Green</option>
                      <option value="blue">Blue</option>
                      <option value="orange">Orange</option>
                      <option value="red">Red</option>
                    </select>
                  </div>
                ) : (
                  <Card
                    title={card.title}
                    description={card.description}
                    badge={card.badge}
                    badgeColor={card.badge_color}
                  />
                )}
              </div>
            ))}
          </div>

          {isEditing && (
            <div className="mt-8 text-center">
              <button
                onClick={addNewCard}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add New Card
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-primary text-white relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit CTA Section"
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

        <div className="mx-auto max-w-7xl px-6 text-center">
          {isEditing ? (
            <>
              <input
                type="text"
                value={displayCta.title}
                onChange={(e) => setEditCta({ ...editCta!, title: e.target.value })}
                className="w-full px-3 py-2 border-2 border-white bg-primary text-white rounded-lg mb-6 text-3xl font-extrabold text-center placeholder-white/50"
                placeholder="Title"
              />
              <textarea
                value={displayCta.description}
                onChange={(e) => setEditCta({ ...editCta!, description: e.target.value })}
                className="w-full max-w-2xl mx-auto px-3 py-2 border-2 border-white bg-primary text-white rounded-lg mb-10 resize-none text-center placeholder-white/50"
                rows={2}
                placeholder="Description"
              />
              <div className="space-y-3 max-w-2xl mx-auto mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Primary button text"
                    value={displayCta.primary_button_text}
                    onChange={(e) => setEditCta({ ...editCta!, primary_button_text: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-white bg-primary text-white rounded-lg placeholder-white/50"
                  />
                  <input
                    type="text"
                    placeholder="Primary button link"
                    value={displayCta.primary_button_href}
                    onChange={(e) => setEditCta({ ...editCta!, primary_button_href: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-white bg-primary text-white rounded-lg placeholder-white/50"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Secondary button text"
                    value={displayCta.secondary_button_text}
                    onChange={(e) => setEditCta({ ...editCta!, secondary_button_text: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-white bg-primary text-white rounded-lg placeholder-white/50"
                  />
                  <input
                    type="text"
                    placeholder="Secondary button link"
                    value={displayCta.secondary_button_href}
                    onChange={(e) => setEditCta({ ...editCta!, secondary_button_href: e.target.value })}
                    className="flex-1 px-3 py-2 border-2 border-white bg-primary text-white rounded-lg placeholder-white/50"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6">{displayCta.title}</h2>
              <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
                {displayCta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={displayCta.primary_button_href}
                  className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                >
                  {displayCta.primary_button_text}
                </a>
                <a
                  href={displayCta.secondary_button_href}
                  className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                >
                  {displayCta.secondary_button_text}
                </a>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
