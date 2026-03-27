'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';
import MetricCounter from './MetricCounter';

interface CommitmentContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraph_1: string;
  paragraph_2: string;
}

interface CtaContent {
  id: string;
  title: string;
  description: string;
  primary_button_text: string;
  primary_button_href: string;
  secondary_button_text: string;
  secondary_button_href: string;
}

export default function EditableMissionCommitment() {
  const [commitment, setCommitment] = useState<CommitmentContent | null>(null);
  const [cta, setCta] = useState<CtaContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editCommitment, setEditCommitment] = useState<CommitmentContent | null>(null);
  const [editCta, setEditCta] = useState<CtaContent | null>(null);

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
    const response = await fetch('/api/mission-commitment');
    if (response.ok) {
      const data = await response.json();
      setCommitment(data.commitment);
      setCta(data.cta);
      setEditCommitment(data.commitment);
      setEditCta(data.cta);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditCommitment(commitment);
    setEditCta(cta);
  };

  const handleSave = async () => {
    if (!editCommitment || !editCta) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/mission-commitment', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commitment: editCommitment,
          cta: editCta
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCommitment(data.commitment);
        setCta(data.cta);
        setIsEditing(false);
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

  if (!commitment || !cta) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayCommitment = isEditing ? editCommitment! : commitment;
  const displayCta = isEditing ? editCta! : cta;

  return (
    <>
      <section id="our-commitment" className="py-20 bg-gray-50 relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Commitment Section"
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
                value={displayCommitment.eyebrow}
                onChange={(e) => setEditCommitment({ ...editCommitment!, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-center"
                placeholder="Eyebrow"
              />
              <input
                type="text"
                value={displayCommitment.title}
                onChange={(e) => setEditCommitment({ ...editCommitment!, title: e.target.value })}
                className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-4 text-2xl font-bold text-center"
                placeholder="Title"
              />
              <textarea
                value={displayCommitment.subtitle}
                onChange={(e) => setEditCommitment({ ...editCommitment!, subtitle: e.target.value })}
                className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none text-center mb-6"
                rows={2}
                placeholder="Subtitle"
              />
            </div>
          ) : (
            <SectionHeading
              eyebrow={displayCommitment.eyebrow}
              title={displayCommitment.title}
              subtitle={displayCommitment.subtitle}
            />
          )}

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <MetricCounter value="95" suffix="%" label="Funds to Programs" />
            <MetricCounter value="100" suffix="%" label="Financial Transparency" />
            <MetricCounter value="85" suffix="%" label="Community Leadership" />
            <MetricCounter value="90" suffix="%" label="Satisfaction Rate" />
          </div>

          <div className="max-w-3xl mx-auto text-center">
            {isEditing ? (
              <>
                <textarea
                  value={displayCommitment.paragraph_1}
                  onChange={(e) => setEditCommitment({ ...editCommitment!, paragraph_1: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-6 resize-none"
                  rows={3}
                  placeholder="Paragraph 1"
                />
                <textarea
                  value={displayCommitment.paragraph_2}
                  onChange={(e) => setEditCommitment({ ...editCommitment!, paragraph_2: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none"
                  rows={3}
                  placeholder="Paragraph 2"
                />
              </>
            ) : (
              <>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {displayCommitment.paragraph_1}
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {displayCommitment.paragraph_2}
                </p>
              </>
            )}
          </div>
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
