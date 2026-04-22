'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import dynamic from 'next/dynamic';
import { PROVINCE_COORDINATES } from './provinceCoordinates';

const ProvinceMap = dynamic(() => import('./ProvinceMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] bg-gray-200 rounded-lg animate-pulse flex items-center justify-center">
      <span className="text-gray-500">Loading map...</span>
    </div>
  ),
});

interface ImplementationApproach {
  number: number;
  approach_en: string;
  approach_km: string;
  description_en: string;
  description_km: string;
}

interface WhereWeDoContent {
  id: string;
  scope_title_km: string;
  scope_content_km: string;
  scope_title_en: string;
  scope_content_en: string;
  target_group_title_km: string;
  target_group_content_km: string;
  target_group_title_en: string;
  target_group_content_en: string;
  target_group_image: string;
  implementation_approaches: ImplementationApproach[];
  current_provinces: number;
  current_clubs: number;
  current_members: number;
  current_girls: number;
  current_nonbinary: number;
  current_indigenous: number;
  current_boys: number;
  current_ethnic_minority: number;
  target_provinces: number;
  target_clubs: number;
  target_members: number;
  target_girls_percent: number;
  target_nonbinary_percent: number;
  target_disability_percent: number;
  target_indigenous_percent: number;
  target_minority_percent: number;
  current_province_names: string[];
  target_province_names: string[];
  selected_province_ids: number[];
  beneficiary_group_1_title_en: string;
  beneficiary_group_1_title_km: string;
  beneficiary_group_1_description_en: string;
  beneficiary_group_1_description_km: string;
  beneficiary_group_2_title_en: string;
  beneficiary_group_2_title_km: string;
  beneficiary_group_2_description_en: string;
  beneficiary_group_2_description_km: string;
}

const BENEFICIARY_DEFAULTS: Pick<
  WhereWeDoContent,
  | 'beneficiary_group_1_title_en'
  | 'beneficiary_group_1_title_km'
  | 'beneficiary_group_1_description_en'
  | 'beneficiary_group_1_description_km'
  | 'beneficiary_group_2_title_en'
  | 'beneficiary_group_2_title_km'
  | 'beneficiary_group_2_description_en'
  | 'beneficiary_group_2_description_km'
> = {
  beneficiary_group_1_title_en: 'Children & Youth',
  beneficiary_group_1_title_km: 'កុមារ និងយុវជន',
  beneficiary_group_1_description_en: 'Ages 6-24 years',
  beneficiary_group_1_description_km: 'អាយុ 6-24 ឆ្នាំ',
  beneficiary_group_2_title_en: 'Club Leaders',
  beneficiary_group_2_title_km: 'អ្នកដឹកនាំក្លឹប',
  beneficiary_group_2_description_en: 'Youth leading communities',
  beneficiary_group_2_description_km: 'យុវជនដែលដឹកនាំសហគមន៍',
};

export default function EditableWhereWeDo() {
  const [content, setContent] = useState<WhereWeDoContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<WhereWeDoContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<"en" | "km">("en");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as "en" | "km";
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }

    fetchContent();
    checkAuth();

    const handleLanguageChange = (event: CustomEvent<string>) => {
      setLanguage(event.detail as "en" | "km");
    };

    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => {
      window.removeEventListener("languageChange", handleLanguageChange as EventListener);
    };
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/where-we-do');
      if (response.ok) {
        const data = await response.json();
        // Ensure selected_province_ids is always an array
        if (!data.selected_province_ids) {
          data.selected_province_ids = [];
        }
        const merged = {
          ...BENEFICIARY_DEFAULTS,
          current_boys: 0,
          current_ethnic_minority: 0,
          ...data,
        } as WhereWeDoContent;
        setContent(merged);
        setEditForm(merged);
        setError(null);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to load content');
        console.error('API Error:', errorData);
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Fetch Error:', err);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(content);
  };

  const handleSave = async () => {
    if (!editForm) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/where-we-do', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedContent = await response.json();
        setContent(updatedContent);
        setIsEditing(false);
      } else {
        const errorData = await response.json();
        console.error('Save error:', errorData);
        alert(`Failed to save changes: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save changes - check console for details');
    } finally {
      setIsSaving(false);
    }
  };

  if (!content) {
    if (error) {
      return (
        <section className="py-20 bg-red-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Failed to Load Content</h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <p className="text-sm text-gray-500">
                Please ensure the database migration has been run: <code className="bg-gray-100 px-2 py-1 rounded">051_create_where_we_do_content.sql</code>
              </p>
              <button
                onClick={fetchContent}
                className="mt-6 px-6 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all"
              >
                Retry
              </button>
            </div>
          </div>
        </section>
      );
    }
    
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="h-8 bg-gray-200 rounded-lg mb-4 animate-pulse" />
          <div className="h-96 bg-gray-200 rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  const displayContent = isEditing ? editForm! : content;
  const isKhmer = language === "km";

  return (
    <div className="relative">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="fixed top-24 right-4 z-50 p-3 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all"
          title="Edit Where We Do Section"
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
        <div className="fixed top-24 right-4 z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg">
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

      {/* Scope and Target Areas Section */}
      <section className="py-16 md:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="mb-6 w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {isKhmer ? displayContent.scope_title_km : displayContent.scope_title_en}
              </h2>
              {isEditing ? (
                <div className="max-w-4xl space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title (Khmer)
                    </label>
                    <input
                      type="text"
                      value={displayContent.scope_title_km}
                      onChange={(e) => setEditForm({ ...editForm!, scope_title_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title (English)
                    </label>
                    <input
                      type="text"
                      value={displayContent.scope_title_en}
                      onChange={(e) => setEditForm({ ...editForm!, scope_title_en: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (Khmer)
                    </label>
                    <textarea
                      value={displayContent.scope_content_km}
                      onChange={(e) => setEditForm({ ...editForm!, scope_content_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                      rows={4}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (English)
                    </label>
                    <textarea
                      value={displayContent.scope_content_en}
                      onChange={(e) => setEditForm({ ...editForm!, scope_content_en: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                      rows={4}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-lg text-gray-700 max-w-3xl leading-relaxed">
                  {isKhmer ? displayContent.scope_content_km : displayContent.scope_content_en}
                </p>
              )}
              <div className="bg-green-50 p-6 rounded-lg mt-10">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {isKhmer ? '🌱 សកម្មភាពបច្ចុប្បន្ន' : '🌱 Where We Are Now'}
                </h3>
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Provinces</label>
                        <input
                          type="number"
                          value={displayContent.current_provinces}
                          onChange={(e) => setEditForm({ ...editForm!, current_provinces: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Clubs</label>
                        <input
                          type="number"
                          value={displayContent.current_clubs}
                          onChange={(e) => setEditForm({ ...editForm!, current_clubs: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Total Members</label>
                        <input
                          type="number"
                          value={displayContent.current_members}
                          onChange={(e) => setEditForm({ ...editForm!, current_members: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Girls</label>
                        <input
                          type="number"
                          value={displayContent.current_girls}
                          onChange={(e) => setEditForm({ ...editForm!, current_girls: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Non-binary</label>
                        <input
                          type="number"
                          value={displayContent.current_nonbinary}
                          onChange={(e) => setEditForm({ ...editForm!, current_nonbinary: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Indigenous</label>
                        <input
                          type="number"
                          value={displayContent.current_indigenous}
                          onChange={(e) => setEditForm({ ...editForm!, current_indigenous: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Boys</label>
                        <input
                          type="number"
                          value={displayContent.current_boys}
                          onChange={(e) => setEditForm({ ...editForm!, current_boys: parseInt(e.target.value, 10) || 0 })}
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Ethnic minority</label>
                        <input
                          type="number"
                          value={displayContent.current_ethnic_minority}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, current_ethnic_minority: parseInt(e.target.value, 10) || 0 })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap gap-4 items-baseline mb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-primary">{displayContent.current_provinces}</span>
                        <span className="text-sm text-gray-600">{isKhmer ? 'ខេត្ត' : 'provinces'}</span>
                      </div>
                      <span className="text-xl text-gray-400">•</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-primary">{displayContent.current_clubs}</span>
                        <span className="text-sm text-gray-600">{isKhmer ? 'ក្លឹប' : 'clubs'}</span>
                      </div>
                      <span className="text-xl text-gray-400">•</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-primary">{displayContent.current_members}</span>
                        <span className="text-sm text-gray-600">{isKhmer ? 'សមាជិក' : 'members'}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 pt-3 border-t border-gray-300">
                      <span>{isKhmer ? 'ស្រី' : 'Girls'} {displayContent.current_girls} {isKhmer ? 'នាក់' : ''}</span>
                      <span>•</span>
                      <span>{isKhmer ? 'យេនឌ័រចម្រុះ' : 'Non-binary'} {displayContent.current_nonbinary} {isKhmer ? 'នាក់' : ''}</span>
                      <span>•</span>
                      <span>{isKhmer ? 'ជនជាតិដើមភាគតិច' : 'Indigenous'} {displayContent.current_indigenous} {isKhmer ? 'នាក់' : ''}</span>
                      <span>•</span>
                      <span>
                        {isKhmer ? 'ប្រុស' : 'Boys'} {displayContent.current_boys} {isKhmer ? 'នាក់' : ''}
                      </span>
                      <span>•</span>
                      <span>
                        {isKhmer ? 'ជនជាតិភាគតិច' : 'Ethnic minority'} {displayContent.current_ethnic_minority}
                        {isKhmer ? 'នាក់' : ''}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-md mb-6 w-full md:w-1/2">
              <ProvinceMap 
                selectedProvinceIds={displayContent.selected_province_ids || []}
                currentProvinces={displayContent.current_province_names}
              />
            </div>
          </div>
          {/* Province Selection for Map Display */}
          {isEditing && (
            <div className="mt-8 bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Select Provinces to Display on Map
              </h4>
              <p className="text-sm text-gray-600 mb-4">
                Check the provinces you want to show as pins on the map below. Selected provinces will appear with markers.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {Object.entries(PROVINCE_COORDINATES).map(([id, province]) => {
                  const provinceId = parseInt(id);
                  const isSelected = displayContent.selected_province_ids?.includes(provinceId) || false;
                  
                  return (
                    <label
                      key={id}
                      className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        isSelected 
                          ? 'bg-primary/10 border-primary' 
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentIds = displayContent.selected_province_ids || [];
                          const newIds = e.target.checked
                            ? [...currentIds, provinceId]
                            : currentIds.filter(id => id !== provinceId);
                          setEditForm({ ...editForm!, selected_province_ids: newIds });
                        }}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className={`text-sm ${isSelected ? 'font-medium text-primary' : 'text-gray-700'}`}>
                        {province.name}
                      </span>
                      {province.coastal && <span className="text-xs">🌊</span>}
                    </label>
                  );
                })}
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => {
                    const allIds = Object.keys(PROVINCE_COORDINATES).map(id => parseInt(id));
                    setEditForm({ ...editForm!, selected_province_ids: allIds });
                  }}
                  className="px-3 py-1.5 bg-primary text-white text-sm rounded hover:bg-[#0d8a40] transition-all"
                >
                  Select All
                </button>
                <button
                  onClick={() => setEditForm({ ...editForm!, selected_province_ids: [] })}
                  className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-all"
                >
                  Clear All
                </button>
                <span className="ml-auto text-sm text-gray-600 self-center">
                  {displayContent.selected_province_ids?.length || 0} / {Object.keys(PROVINCE_COORDINATES).length} selected
                </span>
              </div>
            </div>
          )}

          {/* Statistics - Two boxes side by side */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Stats Box */}


            {/* Target Stats Box */}
            {/* <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {isKhmer ? '🎯 គោលដៅ ៥ឆ្នាំ' : '🎯 5-Year Goals'}
              </h3>
              {isEditing ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Target Provinces</label>
                      <input
                        type="number"
                        value={displayContent.target_provinces}
                        onChange={(e) => setEditForm({ ...editForm!, target_provinces: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Target Clubs</label>
                      <input
                        type="number"
                        value={displayContent.target_clubs}
                        onChange={(e) => setEditForm({ ...editForm!, target_clubs: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Target Members</label>
                      <input
                        type="number"
                        value={displayContent.target_members}
                        onChange={(e) => setEditForm({ ...editForm!, target_members: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Girls %</label>
                      <input
                        type="number"
                        value={displayContent.target_girls_percent}
                        onChange={(e) => setEditForm({ ...editForm!, target_girls_percent: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Non-binary %</label>
                      <input
                        type="number"
                        value={displayContent.target_nonbinary_percent}
                        onChange={(e) => setEditForm({ ...editForm!, target_nonbinary_percent: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Disability %</label>
                      <input
                        type="number"
                        value={displayContent.target_disability_percent}
                        onChange={(e) => setEditForm({ ...editForm!, target_disability_percent: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Indigenous %</label>
                      <input
                        type="number"
                        value={displayContent.target_indigenous_percent}
                        onChange={(e) => setEditForm({ ...editForm!, target_indigenous_percent: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Minority %</label>
                      <input
                        type="number"
                        value={displayContent.target_minority_percent}
                        onChange={(e) => setEditForm({ ...editForm!, target_minority_percent: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap gap-4 items-baseline mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-secondary-blue">{displayContent.target_provinces}</span>
                      <span className="text-sm text-gray-600">{isKhmer ? 'ខេត្ត' : 'provinces'}</span>
                    </div>
                    <span className="text-xl text-gray-400">•</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-secondary-blue">{displayContent.target_clubs}</span>
                      <span className="text-sm text-gray-600">{isKhmer ? 'ក្លឹប' : 'clubs'}</span>
                    </div>
                    <span className="text-xl text-gray-400">•</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-secondary-blue">{displayContent.target_members}</span>
                      <span className="text-sm text-gray-600">{isKhmer ? 'សមាជិក' : 'members'}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 pt-3 border-t border-gray-300">
                    <span>{displayContent.target_girls_percent}% {isKhmer ? 'ស្រី' : 'girls'}</span>
                    <span>•</span>
                    <span>{displayContent.target_nonbinary_percent}% {isKhmer ? 'យេនឌ័រចម្រុះ' : 'non-binary'}</span>
                    <span>•</span>
                    <span>{displayContent.target_disability_percent}% {isKhmer ? 'ពិការភាព' : 'disability'}</span>
                    <span>•</span>
                    <span>{displayContent.target_indigenous_percent}% {isKhmer ? 'ជនជាតិដើម' : 'indigenous'}</span>
                    <span>•</span>
                    <span>{displayContent.target_minority_percent}% {isKhmer ? 'ជនជាតិភាគតិច' : 'minorities'}</span>
                  </div>
                </div>
              )}
            </div> */}
          </div>

          {/* Map and Provinces
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {isKhmer ? 'ផែនទីសកម្មភាព' : 'Our Locations'}
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="inline-block w-3 h-3 bg-primary rounded-full"></span>
                  {isKhmer ? 'តំបន់សកម្មភាពបច្ចុប្បន្ន' : 'Active in these areas'}
                </h4>
                {isEditing ? (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Province Names (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={displayContent.current_province_names?.join(', ') || ''}
                      onChange={(e) => setEditForm({ 
                        ...editForm!, 
                        current_province_names: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                      })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                      placeholder="e.g., Phnom Penh, Siem Reap, Battambang"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {displayContent.current_province_names && displayContent.current_province_names.length > 0 ? (
                      displayContent.current_province_names.map((province, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-gray-400">→</span>
                          <span className="text-gray-700">{province}</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-sm text-gray-500 italic">
                        {isKhmer ? 'មិនទាន់មានឈ្មោះខេត្ត' : 'Province names not yet configured'}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="inline-block w-3 h-3 bg-secondary-blue rounded-full"></span>
                  {isKhmer ? 'តំបន់គោលដៅពង្រីក' : 'Expanding to'}
                </h4>
                {isEditing ? (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Target Province Names (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={displayContent.target_province_names?.join(', ') || ''}
                      onChange={(e) => setEditForm({ 
                        ...editForm!, 
                        target_province_names: e.target.value.split(',').map(s => s.trim()).filter(s => s) 
                      })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                      placeholder="e.g., All 21 provinces including remote areas"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {displayContent.target_province_names && displayContent.target_province_names.length > 0 ? (
                      displayContent.target_province_names.map((province, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-gray-400">→</span>
                          <span className="text-gray-700">{province}</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-sm text-gray-500 italic">
                        {isKhmer ? 'មិនទាន់មានឈ្មោះខេត្ត' : 'Province names not yet configured'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div
            className={`grid grid-cols-1 gap-12 md:grid-cols-2 ${
              isEditing ? 'items-start' : 'items-start md:items-stretch'
            }`}
          >
            {/* Left: Image — md: match right column height via grid stretch + flex fill; width always column-bound (min-w-0). Mobile: fixed aspect. */}
            <div
              className={`relative min-w-0 w-full flex flex-col ${
                !isEditing ? 'md:h-full md:min-h-0' : ''
              }`}
            >
              <div
                className={`flex flex-col min-h-0 ${
                  !isEditing ? 'md:flex-1' : ''
                }`}
              >
                <div
                  className={`relative w-full max-w-full overflow-hidden rounded-lg shadow-lg ${
                    isEditing
                      ? 'aspect-[4/3]'
                      : 'aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[12rem]'
                  }`}
                >
                  <img
                    src={displayContent.target_group_image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80'}
                    alt={isKhmer ? 'កុមារនិងយុវជន' : 'Children and youth in Cambodia'}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>
                {isEditing && (
                  <div className="mt-4 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Image URL
                    </label>
                    <input
                      type="text"
                      value={displayContent.target_group_image || ''}
                      onChange={(e) => setEditForm({ ...editForm!, target_group_image: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm"
                      placeholder="https://example.com/image.jpg"
                    />
                    <p className="text-xs text-gray-500">
                      Enter an image URL or upload to a service like Unsplash/Imgur
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Content */}
            <div className="min-w-0">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {isKhmer ? displayContent.target_group_title_km : displayContent.target_group_title_en}
              </h2>
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title (Khmer)
                    </label>
                    <input
                      type="text"
                      value={displayContent.target_group_title_km}
                      onChange={(e) => setEditForm({ ...editForm!, target_group_title_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title (English)
                    </label>
                    <input
                      type="text"
                      value={displayContent.target_group_title_en}
                      onChange={(e) => setEditForm({ ...editForm!, target_group_title_en: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (Khmer)
                    </label>
                    <textarea
                      value={displayContent.target_group_content_km}
                      onChange={(e) => setEditForm({ ...editForm!, target_group_content_km: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                      rows={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (English)
                    </label>
                    <textarea
                      value={displayContent.target_group_content_en}
                      onChange={(e) => setEditForm({ ...editForm!, target_group_content_en: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                      rows={5}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-8">
                    {isKhmer ? displayContent.target_group_content_km : displayContent.target_group_content_en}
                  </p>
                </div>
              )}

              {/* Beneficiary groups */}
              <div className="grid grid-cols-1 gap-4 mt-8">
                <div className="bg-white p-5 rounded-lg border-2 border-green-200 hover:border-primary transition-colors">
                  {isEditing ? (
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-700">Beneficiary card 1</p>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Title (Khmer)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_1_title_km}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_1_title_km: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Title (English)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_1_title_en}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_1_title_en: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Description (Khmer)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_1_description_km}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_1_description_km: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Description (English)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_1_description_en}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_1_description_en: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">
                          {isKhmer ? displayContent.beneficiary_group_1_title_km : displayContent.beneficiary_group_1_title_en}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {isKhmer
                            ? displayContent.beneficiary_group_1_description_km
                            : displayContent.beneficiary_group_1_description_en}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white p-5 rounded-lg border-2 border-pink-200 hover:border-pink-400 transition-colors">
                  {isEditing ? (
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-700">Beneficiary card 2</p>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Title (Khmer)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_2_title_km}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_2_title_km: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Title (English)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_2_title_en}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_2_title_en: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Description (Khmer)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_2_description_km}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_2_description_km: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Description (English)</label>
                        <input
                          type="text"
                          value={displayContent.beneficiary_group_2_description_en}
                          onChange={(e) =>
                            setEditForm({ ...editForm!, beneficiary_group_2_description_en: e.target.value })
                          }
                          className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">
                          {isKhmer ? displayContent.beneficiary_group_2_title_km : displayContent.beneficiary_group_2_title_en}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {isKhmer
                            ? displayContent.beneficiary_group_2_description_km
                            : displayContent.beneficiary_group_2_description_en}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {isKhmer ? 'វិធីសាស្រ្តអនុវត្ត' : 'How We Work'}
            </h2>
            <p className="text-gray-600 max-w-2xl">
              {isKhmer 
                ? 'ចលនាកុមារប្រើប្រាស់វិធីសាស្រ្តទាំងនេះក្នុងការអនុវត្តកម្មវិធី' 
                : 'Our approach to making real change in communities'}
            </p>
          </div>

          {isEditing ? (
            <div className="bg-gray-50 rounded-lg p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Implementation Approaches (JSON)
              </label>
              <textarea
                value={JSON.stringify(displayContent.implementation_approaches, null, 2)}
                onChange={(e) => {
                  try {
                    const parsed = JSON.parse(e.target.value);
                    setEditForm({ ...editForm!, implementation_approaches: parsed });
                  } catch (err) {
                    // Invalid JSON, keep previous value
                  }
                }}
                className="w-full px-4 py-3 border-2 border-primary rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                rows={20}
              />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {displayContent.implementation_approaches.map((approach: ImplementationApproach, idx: number) => (
                <div
                  key={approach.number}
                  className={`bg-white border-l-4 p-6 hover:shadow-md transition-shadow rounded-lg ${
                    idx % 3 === 0 ? 'border-primary' : idx % 3 === 1 ? 'border-secondary-blue' : 'border-secondary-green'
                  }`}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg ${
                        idx % 3 === 0 ? 'bg-primary/20 text-primary' : 
                        idx % 3 === 1 ? 'bg-secondary-blue/20 text-secondary-blue' : 
                        'bg-secondary-green/20 text-secondary-green'
                      }`}>
                        {approach.number}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {isKhmer ? approach.approach_km : approach.approach_en}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {isKhmer ? approach.description_km : approach.description_en}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
