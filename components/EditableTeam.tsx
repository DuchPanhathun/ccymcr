'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import SectionHeading from './SectionHeading';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  name_km?: string | null;
  role_km?: string | null;
  bio_km?: string | null;
  image?: string;
  linkedin?: string;
  email?: string;
  display_order: number;
  member_type: 'board' | 'staff' | 'intern';
}

const emptyMember: Omit<TeamMember, 'id'> = {
  name: '',
  role: '',
  bio: '',
  name_km: '',
  role_km: '',
  bio_km: '',
  image: '',
  linkedin: '',
  email: '',
  display_order: 0,
  member_type: 'staff',
};

export default function EditableTeam() {
  const [boardMembers, setBoardMembers] = useState<TeamMember[]>([]);
  const [staffMembers, setStaffMembers] = useState<TeamMember[]>([]);
  const [internMembers, setInternMembers] = useState<TeamMember[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<TeamMember>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [language, setLanguage] = useState<'en' | 'km'>(() => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem('language') as 'en' | 'km') || 'en';
  });

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchTeamMembers();
    checkAuth();
  }, []);

  useEffect(() => {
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

  const fetchTeamMembers = async () => {
    const response = await fetch('/api/team');
    if (response.ok) {
      const data = await response.json();
      const board = data.filter((m: TeamMember) => m.member_type === 'board');
      const staff = data.filter((m: TeamMember) => m.member_type === 'staff');
      const intern = data.filter((m: TeamMember) => m.member_type === 'intern');
      setBoardMembers(board);
      setStaffMembers(staff);
      setInternMembers(intern);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingMemberId(null);
    setEditForm({});
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setEditForm(member);
  };

  const handleAddNew = (memberType: 'board' | 'staff' | 'intern') => {
    const allMembers = [...boardMembers, ...staffMembers, ...internMembers];
    const maxOrder = allMembers.length > 0 ? Math.max(...allMembers.map(m => m.display_order)) : 0;
    setEditingMemberId('new');
    setEditForm({ ...emptyMember, display_order: maxOrder + 1, member_type: memberType });
  };

  const handleSaveMember = async () => {
    if (!editForm.name || !editForm.role || !editForm.bio) {
      alert('Please fill in all required fields (name, role, bio)');
      return;
    }

    setIsSaving(true);
    try {
      if (editingMemberId === 'new') {
        const response = await fetch('/api/team', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editForm),
        });

        if (response.ok) {
          await fetchTeamMembers();
          setEditingMemberId(null);
          setEditForm({});
        } else {
          alert('Failed to add team member');
        }
      } else {
        const response = await fetch('/api/team', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...editForm, id: editingMemberId }),
        });

        if (response.ok) {
          await fetchTeamMembers();
          setEditingMemberId(null);
          setEditForm({});
        } else {
          alert('Failed to update team member');
        }
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) {
      return;
    }

    try {
      const response = await fetch(`/api/team?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchTeamMembers();
      } else {
        alert('Failed to delete team member');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete team member');
    }
  };

  const handleCancelEdit = () => {
    setEditingMemberId(null);
    setEditForm({});
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `team-images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('public-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('public-images')
        .getPublicUrl(filePath);

      setEditForm({ ...editForm, image: data.publicUrl });
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const isKhmer = language === "km";

  const memberName = (m: TeamMember) =>
    language === 'km' && m.name_km?.trim() ? m.name_km!.trim() : m.name;
  const memberRole = (m: TeamMember) =>
    language === 'km' && m.role_km?.trim() ? m.role_km!.trim() : m.role;
  const memberBio = (m: TeamMember) =>
    language === 'km' && m.bio_km?.trim() ? m.bio_km!.trim() : m.bio;

  return (
    <section id="our-team" className="py-20 bg-gray-50 relative group">
      {isAuthenticated && !isEditing && (
        <button
          onClick={handleEdit}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
          title="Edit Team Section"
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
        <SectionHeading
          align='middle'
          eyebrow={isKhmer ? 'ក្រុមយើង' : 'Our Team'}
          title={isKhmer ? 'ជួបជាមួយនឹងអ្នកដែលធ្វើឲវាកើតឡើង' : 'Meet the People Making It Happen'}
          subtitle={isKhmer ? 'អ្នកជំនាញដែលខិតខំប្រឹងប្រែងធ្វើការពេញម៉ោង ដើម្បីបង្កើតការផ្លាស់ប្តូរជាវិជ្ជមាន។' : 'Dedicated professionals working around the clock to create positive change.'}
        />

        {/* Board Members Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">{isKhmer ? 'ក្រុមសិក្សារភិបាល' : 'Board Members'}</h3>
            {isEditing && (
              <button
                onClick={() => handleAddNew('board')}
                className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all text-sm"
              >
                + {isKhmer ? 'បន្ថែមសមាជិកក្រុមសិក្សារភិបាល' : 'Add Board Member'}
              </button>
            )}
          </div>
          <div className="overflow-x-auto pb-4 -mx-6 px-6">
            <div className="flex gap-4">
              {boardMembers.map((member) => (
                <div key={member.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow relative group/card">
                  {isEditing && (
                    <div className="absolute top-1.5 right-1.5 z-10 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditMember(member)}
                        className="p-1.5 bg-white rounded-full shadow-lg hover:bg-gray-100"
                        title="Edit"
                      >
                        <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="p-1.5 bg-red-500 rounded-full shadow-lg hover:bg-red-600"
                        title="Delete"
                      >
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  )}
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary-green/20 overflow-hidden">
                    {member.image ? (
                      <img src={member.image} alt={memberName(member)} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3
                      className={`text-sm font-bold text-gray-900 mb-0.5 line-clamp-1 ${language === 'km' && member.name_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.name_km?.trim() ? 'km' : 'en'}
                    >
                      {memberName(member)}
                    </h3>
                    <p
                      className={`text-primary font-semibold mb-2 text-xs line-clamp-1 ${language === 'km' && member.role_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.role_km?.trim() ? 'km' : 'en'}
                    >
                      {memberRole(member)}
                    </p>
                    <p
                      className={`text-gray-600 text-xs leading-relaxed line-clamp-2 mb-2 ${language === 'km' && member.bio_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.bio_km?.trim() ? 'km' : 'en'}
                    >
                      {memberBio(member)}
                    </p>
                    <div className="flex gap-2">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="LinkedIn"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="Email"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Staff Members Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">{isKhmer ? 'បុគ្គលិកការងារ' : 'Staff Members'}</h3>
            {isEditing && (
              <button
                onClick={() => handleAddNew('staff')}
                className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all text-sm"
              >
                + {isKhmer ? 'បន្ថែមសមាជិកបុគ្គលការងារ' : 'Add Staff Member'}
              </button>
            )}
          </div>
          <div className="overflow-x-auto pb-4 -mx-6 px-6">
            <div className="flex gap-4">
              {staffMembers.map((member) => (
                <div key={member.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow relative group/card">
                  {isEditing && (
                    <div className="absolute top-1.5 right-1.5 z-10 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditMember(member)}
                        className="p-1.5 bg-white rounded-full shadow-lg hover:bg-gray-100"
                        title="Edit"
                      >
                        <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="p-1.5 bg-red-500 rounded-full shadow-lg hover:bg-red-600"
                        title="Delete"
                      >
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  )}
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary-green/20 overflow-hidden">
                    {member.image ? (
                      <img src={member.image} alt={memberName(member)} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3
                      className={`text-sm font-bold text-gray-900 mb-0.5 line-clamp-1 ${language === 'km' && member.name_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.name_km?.trim() ? 'km' : 'en'}
                    >
                      {memberName(member)}
                    </h3>
                    <p
                      className={`text-primary font-semibold mb-2 text-xs line-clamp-1 ${language === 'km' && member.role_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.role_km?.trim() ? 'km' : 'en'}
                    >
                      {memberRole(member)}
                    </p>
                    <p
                      className={`text-gray-600 text-xs leading-relaxed line-clamp-2 mb-2 ${language === 'km' && member.bio_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.bio_km?.trim() ? 'km' : 'en'}
                    >
                      {memberBio(member)}
                    </p>
                    <div className="flex gap-2">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="LinkedIn"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="Email"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interns & Volunteers Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">{isKhmer ? 'អ្នកហាត់ការ & អ្នកស្ម័គ្រចិត្ត' : 'Interns & Volunteers'}</h3>
            {isEditing && (
              <button
                onClick={() => handleAddNew('intern')}
                className="px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all text-sm"
              >
                + {isKhmer ? 'បន្ថែមអ្នកហាត់ការ/អ្នកស្ម័គ្រចិត្ត' : 'Add Intern/Volunteer'}
              </button>
            )}
          </div>
          <div className="overflow-x-auto pb-4 -mx-6 px-6">
            <div className="flex gap-4">
              {internMembers.map((member) => (
                <div key={member.id} className="flex-shrink-0 w-48 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow relative group/card">
                  {isEditing && (
                    <div className="absolute top-1.5 right-1.5 z-10 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditMember(member)}
                        className="p-1.5 bg-white rounded-full shadow-lg hover:bg-gray-100"
                        title="Edit"
                      >
                        <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="p-1.5 bg-red-500 rounded-full shadow-lg hover:bg-red-600"
                        title="Delete"
                      >
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  )}
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary-green/20 overflow-hidden">
                    {member.image ? (
                      <img src={member.image} alt={memberName(member)} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3
                      className={`text-sm font-bold text-gray-900 mb-0.5 line-clamp-1 ${language === 'km' && member.name_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.name_km?.trim() ? 'km' : 'en'}
                    >
                      {memberName(member)}
                    </h3>
                    <p
                      className={`text-primary font-semibold mb-2 text-xs line-clamp-1 ${language === 'km' && member.role_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.role_km?.trim() ? 'km' : 'en'}
                    >
                      {memberRole(member)}
                    </p>
                    <p
                      className={`text-gray-600 text-xs leading-relaxed line-clamp-2 mb-2 ${language === 'km' && member.bio_km?.trim() ? 'font-khmer' : ''}`}
                      lang={language === 'km' && member.bio_km?.trim() ? 'km' : 'en'}
                    >
                      {memberBio(member)}
                    </p>
                    <div className="flex gap-2">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="LinkedIn"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                          aria-label="Email"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {editingMemberId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {editingMemberId === 'new' ? 'Add New Team Member' : 'Edit Team Member'}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Member Type *</label>
                  <select
                    value={editForm.member_type || 'staff'}
                    onChange={(e) => setEditForm({ ...editForm, member_type: e.target.value as 'board' | 'staff' | 'intern' })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option value="board">Board Member</option>
                    <option value="staff">Staff Member</option>
                    <option value="intern">Intern/Volunteer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role *</label>
                  <input
                    type="text"
                    value={editForm.role || ''}
                    onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="Executive Director"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bio *</label>
                  <textarea
                    value={editForm.bio || ''}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                    rows={3}
                    placeholder="Brief bio about the team member..."
                  />
                </div>

                <p className="text-sm text-gray-500 -mt-2">
                  Optional Khmer fields below: when the site language is Khmer, these are shown when filled; otherwise English is used.
                </p>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name (Khmer)</label>
                  <input
                    type="text"
                    value={editForm.name_km || ''}
                    onChange={(e) => setEditForm({ ...editForm, name_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    placeholder="ឈ្មោះ"
                    lang="km"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role (Khmer)</label>
                  <input
                    type="text"
                    value={editForm.role_km || ''}
                    onChange={(e) => setEditForm({ ...editForm, role_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    placeholder="តួនាទី"
                    lang="km"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bio (Khmer)</label>
                  <textarea
                    value={editForm.bio_km || ''}
                    onChange={(e) => setEditForm({ ...editForm, bio_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                    rows={3}
                    placeholder="សង្ខេបអំពីសមាជិកក្រុម..."
                    lang="km"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Image</label>
                  {editForm.image && (
                    <div className="mb-3 w-32 h-32 rounded-lg overflow-hidden">
                      <img src={editForm.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <input
                    type="text"
                    value={editForm.image || ''}
                    onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none mb-2"
                    placeholder="https://example.com/image.jpg"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-sm text-gray-500">or</span>
                    </div>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploadingImage}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40] file:cursor-pointer disabled:opacity-50"
                  />
                  {isUploadingImage && (
                    <p className="text-sm text-gray-500 mt-2">Uploading...</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">LinkedIn URL</label>
                  <input
                    type="text"
                    value={editForm.linkedin || ''}
                    onChange={(e) => setEditForm({ ...editForm, linkedin: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                  <input
                    type="number"
                    value={editForm.display_order || 0}
                    onChange={(e) => setEditForm({ ...editForm, display_order: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCancelEdit}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveMember}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
