'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';

interface ApproachHeading {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

interface ApproachStep {
  id: string;
  step_number: number;
  title: string;
  description: string;
  display_order: number;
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

export default function EditableProgramsApproach() {
  const [heading, setHeading] = useState<ApproachHeading | null>(null);
  const [steps, setSteps] = useState<ApproachStep[]>([]);
  const [cta, setCta] = useState<CtaContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editHeading, setEditHeading] = useState<ApproachHeading | null>(null);
  const [editSteps, setEditSteps] = useState<ApproachStep[]>([]);
  const [editCta, setEditCta] = useState<CtaContent | null>(null);
  const [deletedStepIds, setDeletedStepIds] = useState<string[]>([]);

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
    const response = await fetch('/api/programs-approach');
    if (response.ok) {
      const data = await response.json();
      setHeading(data.heading);
      setSteps(data.steps);
      setCta(data.cta);
      setEditHeading(data.heading);
      setEditSteps(data.steps);
      setEditCta(data.cta);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditSteps(steps);
    setEditCta(cta);
    setDeletedStepIds([]);
  };

  const handleSave = async () => {
    if (!editHeading || !editSteps || !editCta) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/programs-approach', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: editHeading,
          steps: editSteps,
          cta: editCta,
          deletedStepIds: deletedStepIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setSteps(data.steps);
        setCta(data.cta);
        setIsEditing(false);
        setDeletedStepIds([]);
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

  const updateStep = (index: number, field: keyof ApproachStep, value: string | number) => {
    const newSteps = [...editSteps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setEditSteps(newSteps);
  };

  const addNewStep = () => {
    const newStep: ApproachStep = {
      id: `new-${Date.now()}`,
      step_number: editSteps.length + 1,
      title: 'New Step',
      description: 'Enter description here',
      display_order: editSteps.length + 1
    };
    setEditSteps([...editSteps, newStep]);
  };

  const deleteStep = (index: number) => {
    const stepToDelete = editSteps[index];
    if (!stepToDelete.id.startsWith('new-')) {
      setDeletedStepIds([...deletedStepIds, stepToDelete.id]);
    }
    const newSteps = editSteps.filter((_, i) => i !== index);
    setEditSteps(newSteps);
  };

  if (!heading || !steps.length || !cta) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displaySteps = isEditing ? editSteps : steps;
  const displayCta = isEditing ? editCta! : cta;

  return (
    <>
      <section className="py-20 bg-gray-50 relative group">
        {isAuthenticated && !isEditing && (
          <button
            onClick={handleEdit}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title="Edit Approach Section"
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

          <div className="grid md:grid-cols-4 gap-8">
            {displaySteps.map((step, index) => (
              <div key={step.id} className="text-center relative">
                {isEditing && (
                  <button
                    onClick={() => deleteStep(index)}
                    className="absolute top-0 right-0 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete this step"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                {isEditing ? (
                  <>
                    <input
                      type="number"
                      value={step.step_number}
                      onChange={(e) => updateStep(index, 'step_number', parseInt(e.target.value))}
                      className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl text-center mx-auto mb-4 border-2 border-primary"
                      min="1"
                    />
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => updateStep(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg mb-2 text-lg font-bold text-center"
                      placeholder="Title"
                    />
                    <textarea
                      value={step.description}
                      onChange={(e) => updateStep(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border-2 border-primary rounded-lg resize-none text-sm text-center"
                      rows={3}
                      placeholder="Description"
                    />
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                      {step.step_number}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>

          {isEditing && (
            <div className="mt-8 text-center">
              <button
                onClick={addNewStep}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add New Step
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
