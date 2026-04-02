'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';

interface Partner {
  id: string;
  name: string;
  name_km?: string | null;
  logo_url: string;
  row_number: number;
  display_order: number;
  isUploading?: boolean;
}

interface PartnersHeading {
  id: string;
  title: string;
  subtitle: string;
  title_km?: string | null;
  subtitle_km?: string | null;
}

export default function EditablePartners() {
  const [heading, setHeading] = useState<PartnersHeading | null>(null);
  const [partnersRowOne, setPartnersRowOne] = useState<Partner[]>([]);
  const [partnersRowTwo, setPartnersRowTwo] = useState<Partner[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editHeading, setEditHeading] = useState<PartnersHeading | null>(null);
  const [editPartnersRowOne, setEditPartnersRowOne] = useState<Partner[]>([]);
  const [editPartnersRowTwo, setEditPartnersRowTwo] = useState<Partner[]>([]);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [language, setLanguage] = useState<'en' | 'km'>(() => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem('language') as 'en' | 'km') || 'en';
  });
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchPartners();
    checkAuth();
    const handleLanguageChange = (e: CustomEvent<'en' | 'km'>) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    return () => window.removeEventListener('languageChange', handleLanguageChange as EventListener);
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchPartners = async () => {
    const response = await fetch('/api/partners');
    if (response.ok) {
      const data = await response.json();
      setHeading(data.heading);
      const rowOne = data.partners.filter((p: Partner) => p.row_number === 1);
      const rowTwo = data.partners.filter((p: Partner) => p.row_number === 2);
      setPartnersRowOne(rowOne);
      setPartnersRowTwo(rowTwo);
      setEditHeading(data.heading);
      setEditPartnersRowOne(rowOne);
      setEditPartnersRowTwo(rowTwo);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditHeading(heading);
    setEditPartnersRowOne(partnersRowOne);
    setEditPartnersRowTwo(partnersRowTwo);
    setDeletedIds([]);
  };

  const handleSave = async () => {
    if (!editHeading) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/partners', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heading: editHeading,
          partnersRowOne: editPartnersRowOne,
          partnersRowTwo: editPartnersRowTwo,
          deletedIds: deletedIds
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setHeading(data.heading);
        setPartnersRowOne(data.partners.filter((p: Partner) => p.row_number === 1));
        setPartnersRowTwo(data.partners.filter((p: Partner) => p.row_number === 2));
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

  const updatePartner = (row: number, index: number, field: keyof Partner, value: string) => {
    if (row === 1) {
      const newPartners = [...editPartnersRowOne];
      newPartners[index] = { ...newPartners[index], [field]: value };
      setEditPartnersRowOne(newPartners);
    } else {
      const newPartners = [...editPartnersRowTwo];
      newPartners[index] = { ...newPartners[index], [field]: value };
      setEditPartnersRowTwo(newPartners);
    }
  };

  const addPartner = (row: number) => {
    const newPartner: Partner = {
      id: `new-${Date.now()}`,
      name: 'New Partner',
      name_km: '',
      logo_url: '',
      row_number: row,
      display_order: row === 1 ? editPartnersRowOne.length + 1 : editPartnersRowTwo.length + 1
    };
    
    if (row === 1) {
      setEditPartnersRowOne([...editPartnersRowOne, newPartner]);
    } else {
      setEditPartnersRowTwo([...editPartnersRowTwo, newPartner]);
    }
  };

  const deletePartner = (row: number, index: number) => {
    if (row === 1) {
      const partnerToDelete = editPartnersRowOne[index];
      if (!partnerToDelete.id.startsWith('new-')) {
        setDeletedIds([...deletedIds, partnerToDelete.id]);
      }
      setEditPartnersRowOne(editPartnersRowOne.filter((_, i) => i !== index));
    } else {
      const partnerToDelete = editPartnersRowTwo[index];
      if (!partnerToDelete.id.startsWith('new-')) {
        setDeletedIds([...deletedIds, partnerToDelete.id]);
      }
      setEditPartnersRowTwo(editPartnersRowTwo.filter((_, i) => i !== index));
    }
  };

  const handleImageUpload = async (row: number, index: number, file: File) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `partner-logos/${fileName}`;

      if (row === 1) {
        const newPartners = [...editPartnersRowOne];
        newPartners[index] = { ...newPartners[index], isUploading: true };
        setEditPartnersRowOne(newPartners);
      } else {
        const newPartners = [...editPartnersRowTwo];
        newPartners[index] = { ...newPartners[index], isUploading: true };
        setEditPartnersRowTwo(newPartners);
      }

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      if (row === 1) {
        const newPartners = [...editPartnersRowOne];
        newPartners[index] = { 
          ...newPartners[index], 
          logo_url: data.publicUrl,
          isUploading: false 
        };
        setEditPartnersRowOne(newPartners);
      } else {
        const newPartners = [...editPartnersRowTwo];
        newPartners[index] = { 
          ...newPartners[index], 
          logo_url: data.publicUrl,
          isUploading: false 
        };
        setEditPartnersRowTwo(newPartners);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
      
      if (row === 1) {
        const newPartners = [...editPartnersRowOne];
        newPartners[index] = { ...newPartners[index], isUploading: false };
        setEditPartnersRowOne(newPartners);
      } else {
        const newPartners = [...editPartnersRowTwo];
        newPartners[index] = { ...newPartners[index], isUploading: false };
        setEditPartnersRowTwo(newPartners);
      }
    }
  };

  if (!heading) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  const displayHeading = isEditing ? editHeading! : heading;
  const displayRowOne = isEditing ? editPartnersRowOne : partnersRowOne;
  const displayRowTwo = isEditing ? editPartnersRowTwo : partnersRowTwo;
  const isKhmer = language === "km";

  const sectionTitle =
    isKhmer && displayHeading.title_km?.trim()
      ? displayHeading.title_km
      : displayHeading.title;
  const sectionSubtitle =
    isKhmer && displayHeading.subtitle_km?.trim()
      ? displayHeading.subtitle_km
      : displayHeading.subtitle;

  const partnerDisplayName = (p: Partner) =>
    isKhmer && p.name_km?.trim() ? p.name_km : p.name;

  return (
    <section id="our-partner" className="py-20 bg-gray-50 overflow-hidden relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Partners"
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

      <div className="mx-auto max-w-7xl px-6 mb-12 text-center">
        {isEditing ? (
          <>
            <input
              type="text"
              value={displayHeading.title}
              onChange={(e) => setEditHeading({ ...editHeading!, title: e.target.value })}
              className="w-full max-w-2xl mx-auto px-3 py-2 border-2 border-primary rounded-lg mb-4 text-3xl font-bold text-center"
              placeholder="Title (English)"
            />
            <textarea
              value={displayHeading.subtitle}
              onChange={(e) => setEditHeading({ ...editHeading!, subtitle: e.target.value })}
              className="w-full max-w-3xl mx-auto px-3 py-2 border-2 border-primary rounded-lg resize-none text-center mb-4"
              rows={2}
              placeholder="Subtitle (English)"
            />
            <input
              type="text"
              value={displayHeading.title_km ?? ''}
              onChange={(e) =>
                setEditHeading({ ...editHeading!, title_km: e.target.value })
              }
              className="w-full max-w-2xl mx-auto px-3 py-2 border-2 border-gray-300 rounded-lg mb-4 text-3xl font-bold text-center font-khmer"
              placeholder="ចំណងជើង (ខ្មែរ)"
            />
            <textarea
              value={displayHeading.subtitle_km ?? ''}
              onChange={(e) =>
                setEditHeading({ ...editHeading!, subtitle_km: e.target.value })
              }
              className="w-full max-w-3xl mx-auto px-3 py-2 border-2 border-gray-300 rounded-lg resize-none text-center font-khmer"
              rows={2}
              placeholder="អត្ថបទរង (ខ្មែរ)"
            />
          </>
        ) : (
          <>
            <h2
              className={`text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 ${
                isKhmer && displayHeading.title_km?.trim() ? 'font-khmer' : ''
              }`}
            >
              {sectionTitle}
            </h2>
            <p
              className={`text-lg text-gray-600 max-w-3xl mx-auto ${
                isKhmer && displayHeading.subtitle_km?.trim() ? 'font-khmer' : ''
              }`}
            >
              {sectionSubtitle}
            </p>
          </>
        )}
      </div>

      {isEditing ? (
        <div className="mx-auto max-w-7xl px-6 space-y-8">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Partners Row (Left to Right)</h3>
              <button
                onClick={() => addPartner(1)}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all text-sm"
              >
                + Add Partner
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayRowOne.map((partner, index) => (
                <div key={partner.id} className="border-2 border-primary rounded-lg p-4 relative">
                  <button
                    onClick={() => deletePartner(1, index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete partner"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  
                  {partner.logo_url && (
                    <div className="mb-3 flex h-24 w-full min-h-0 min-w-0 items-center justify-center bg-gray-50 rounded-lg p-2">
                      <Image
                        src={partner.logo_url}
                        alt={partnerDisplayName(partner)}
                        width={560}
                        height={200}
                        className="max-h-full max-w-full min-h-0 min-w-0 w-auto h-auto object-contain object-center"
                        sizes="(max-width: 1024px) 100vw, 560px"
                      />
                    </div>
                  )}
                  
                  <div className="mb-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Upload Logo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(1, index, file);
                      }}
                      disabled={partner.isUploading}
                      className="w-full text-sm text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                    />
                    {partner.isUploading && (
                      <p className="text-xs text-primary mt-1">Uploading...</p>
                    )}
                  </div>

                  <input
                    type="text"
                    value={partner.name}
                    onChange={(e) => updatePartner(1, index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                    placeholder="Partner name (English)"
                  />
                  <input
                    type="text"
                    value={partner.name_km ?? ''}
                    onChange={(e) => updatePartner(1, index, 'name_km', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 font-khmer"
                    placeholder="ឈ្មោះ (ខ្មែរ)"
                  />
                  <input
                    type="text"
                    value={partner.logo_url}
                    onChange={(e) => updatePartner(1, index, 'logo_url', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="Logo URL (or upload above)"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Members Row (Right to Left)</h3>
              <button
                onClick={() => addPartner(2)}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all text-sm"
              >
                + Add Member
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayRowTwo.map((partner, index) => (
                <div key={partner.id} className="border-2 border-primary rounded-lg p-4 relative">
                  <button
                    onClick={() => deletePartner(2, index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all z-10"
                    title="Delete member"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  
                  {partner.logo_url && (
                    <div className="mb-3 flex h-24 w-full min-h-0 min-w-0 items-center justify-center bg-gray-50 rounded-lg p-2">
                      <Image
                        src={partner.logo_url}
                        alt={partnerDisplayName(partner)}
                        width={560}
                        height={200}
                        className="max-h-full max-w-full min-h-0 min-w-0 w-auto h-auto object-contain object-center"
                        sizes="(max-width: 1024px) 100vw, 560px"
                      />
                    </div>
                  )}
                  
                  <div className="mb-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Upload Logo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(2, index, file);
                      }}
                      disabled={partner.isUploading}
                      className="w-full text-sm text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                    />
                    {partner.isUploading && (
                      <p className="text-xs text-primary mt-1">Uploading...</p>
                    )}
                  </div>

                  <input
                    type="text"
                    value={partner.name}
                    onChange={(e) => updatePartner(2, index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                    placeholder="Member name (English)"
                  />
                  <input
                    type="text"
                    value={partner.name_km ?? ''}
                    onChange={(e) => updatePartner(2, index, 'name_km', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 font-khmer"
                    placeholder="ឈ្មោះ (ខ្មែរ)"
                  />
                  <input
                    type="text"
                    value={partner.logo_url}
                    onChange={(e) => updatePartner(2, index, 'logo_url', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="Logo URL (or upload above)"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <style jsx>{`
            @keyframes scroll-left {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            @keyframes scroll-right {
              0% {
                transform: translateX(-50%);
              }
              100% {
                transform: translateX(0);
              }
            }
            .animate-scroll-left {
              animation: scroll-left 30s linear infinite;
            }
            .animate-scroll-right {
              animation: scroll-right 30s linear infinite;
            }
            .partner-row:hover .animate-scroll-left,
            .partner-row:hover .animate-scroll-right {
              animation-play-state: paused;
            }
          `}</style>

          <div className="space-y-6">
            <div className="partner-row relative">
              <div className="flex gap-8 animate-scroll-left">
                {[...displayRowOne, ...displayRowOne].map((partner, index) => (
                  <div
                    key={`${partner.id}-${index}`}
                    className="flex h-32 min-h-0 w-72 min-w-0 flex-shrink-0 items-center justify-center overflow-visible rounded-xl border border-gray-200 bg-white p-4 hover:shadow-lg transition-all"
                  >
                    {partner.logo_url ? (
                      <div className="flex h-full min-h-0 w-full min-w-0 flex-1 items-center justify-center self-stretch px-1 py-0.5">
                        <Image
                          src={partner.logo_url}
                          alt={partnerDisplayName(partner)}
                          width={560}
                          height={280}
                          className="max-h-full max-w-full min-h-0 min-w-0 w-auto h-auto object-contain object-center"
                          sizes="(max-width: 768px) 85vw, 256px"
                        />
                      </div>
                    ) : (
                      <span
                        className={`text-gray-700 font-semibold text-center text-sm ${
                          isKhmer && partner.name_km?.trim() ? 'font-khmer' : ''
                        }`}
                      >
                        {partnerDisplayName(partner)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="partner-row relative">
              <div className="flex gap-8 animate-scroll-right">
                {[...displayRowTwo, ...displayRowTwo].map((partner, index) => (
                  <div
                    key={`${partner.id}-${index}`}
                    className="flex h-32 min-h-0 w-72 min-w-0 flex-shrink-0 items-center justify-center overflow-visible rounded-xl border border-gray-200 bg-white p-4 hover:shadow-lg transition-all"
                  >
                    {partner.logo_url ? (
                      <div className="flex h-full min-h-0 w-full min-w-0 flex-1 items-center justify-center self-stretch px-1 py-0.5">
                        <Image
                          src={partner.logo_url}
                          alt={partnerDisplayName(partner)}
                          width={560}
                          height={280}
                          className="max-h-full max-w-full min-h-0 min-w-0 w-auto h-auto object-contain object-center"
                          sizes="(max-width: 768px) 85vw, 256px"
                        />
                      </div>
                    ) : (
                      <span
                        className={`text-gray-700 font-semibold text-center text-sm ${
                          isKhmer && partner.name_km?.trim() ? 'font-khmer' : ''
                        }`}
                      >
                        {partnerDisplayName(partner)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
