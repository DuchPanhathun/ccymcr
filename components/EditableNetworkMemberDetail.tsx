"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";
import Link from "next/link";
import type { NetworkMemberWithTeam, NetworkMemberTeam } from "@/types/network";

interface EditableNetworkMemberDetailProps {
  slug: string;
}

export default function EditableNetworkMemberDetail({ slug }: EditableNetworkMemberDetailProps) {
  const [member, setMember] = useState<NetworkMemberWithTeam | null>(null);
  const [team, setTeam] = useState<NetworkMemberTeam[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<NetworkMemberWithTeam | null>(null);
  const [editTeam, setEditTeam] = useState<NetworkMemberTeam[]>([]);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });

  const supabase = createClient();

  useEffect(() => {
    fetchMemberData();
    checkAuth();

    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };

    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, [slug]);

  const checkAuth = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchMemberData = async () => {
    const { data: memberData, error: memberError } = await supabase
      .from("network_members")
      .select("*")
      .eq("slug", slug)
      .single();

    if (memberError || !memberData) {
      return;
    }

    const { data: teamData } = await supabase
      .from("network_member_team")
      .select("*")
      .eq("network_member_id", memberData.id)
      .order("sort_order", { ascending: true });

    const memberWithTeam: NetworkMemberWithTeam = {
      ...memberData,
      team: teamData || [],
    };

    setMember(memberWithTeam);
    setTeam(teamData || []);
    setEditForm(memberWithTeam);
    setEditTeam(teamData || []);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(member);
    setEditTeam(team);
  };

  const handleSave = async () => {
    if (!editForm) return;

    setIsSaving(true);
    try {
      const { error: memberError } = await supabase
        .from("network_members")
        .update({
          name: editForm.name,
          name_km: editForm.name_km,
          description: editForm.description,
          description_km: editForm.description_km,
          vision: editForm.vision,
          vision_km: editForm.vision_km,
          goals: editForm.goals,
          goals_km: editForm.goals_km,
          target_area: editForm.target_area,
          target_area_km: editForm.target_area_km,
          province: editForm.province,
          province_km: editForm.province_km,
          category: editForm.category,
          category_km: editForm.category_km,
          country: editForm.country,
          country_km: editForm.country_km,
          focus: editForm.focus,
          focus_km: editForm.focus_km,
          contact_email: editForm.contact_email,
          image_url: editForm.image_url,
          member_type: editForm.member_type,
        })
        .eq("id", editForm.id);

      if (memberError) throw memberError;

      for (const teamMember of editTeam) {
        if (teamMember.id.startsWith("new-")) {
          const { error } = await supabase.from("network_member_team").insert({
            network_member_id: editForm.id,
            name: teamMember.name,
            name_km: teamMember.name_km,
            gender: teamMember.gender,
            position: teamMember.position,
            position_km: teamMember.position_km,
            notes: teamMember.notes,
            notes_km: teamMember.notes_km,
            sort_order: teamMember.sort_order,
          });
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("network_member_team")
            .update({
              name: teamMember.name,
              name_km: teamMember.name_km,
              gender: teamMember.gender,
              position: teamMember.position,
              position_km: teamMember.position_km,
              notes: teamMember.notes,
              notes_km: teamMember.notes_km,
              sort_order: teamMember.sort_order,
            })
            .eq("id", teamMember.id);
          if (error) throw error;
        }
      }

      await fetchMemberData();
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving:", error);
      alert("Failed to save changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editForm) return;

    setIsUploadingImage(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `network-members/${fileName}`;

      const { error: uploadError } = await supabase.storage.from("images").upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("images").getPublicUrl(filePath);

      setEditForm({ ...editForm, image_url: publicUrl });
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleAddTeamMember = () => {
    const newMember: NetworkMemberTeam = {
      id: `new-${Date.now()}`,
      network_member_id: editForm!.id,
      name: "",
      name_km: "",
      gender: "male",
      position: "",
      position_km: "",
      notes: "",
      notes_km: "",
      sort_order: editTeam.length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setEditTeam([...editTeam, newMember]);
  };

  const handleRemoveTeamMember = async (index: number) => {
    const teamMember = editTeam[index];
    if (!teamMember.id.startsWith("new-")) {
      if (confirm("Are you sure you want to delete this team member?")) {
        const { error } = await supabase.from("network_member_team").delete().eq("id", teamMember.id);
        if (error) {
          alert("Failed to delete team member");
          return;
        }
      } else {
        return;
      }
    }
    setEditTeam(editTeam.filter((_, i) => i !== index));
  };

  const handleUpdateTeamMember = (index: number, field: keyof NetworkMemberTeam, value: any) => {
    const updated = [...editTeam];
    updated[index] = { ...updated[index], [field]: value };
    setEditTeam(updated);
  };

  const handleAddGoal = () => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      goals: [...(editForm.goals || []), ""],
      goals_km: [...(editForm.goals_km || []), ""],
    });
  };

  const handleUpdateGoal = (index: number, value: string, isKhmer: boolean = false) => {
    if (!editForm) return;
    const field = isKhmer ? "goals_km" : "goals";
    const updated = [...(editForm[field] || [])];
    updated[index] = value;
    setEditForm({ ...editForm, [field]: updated });
  };

  const handleRemoveGoal = (index: number) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      goals: editForm.goals?.filter((_, i) => i !== index),
      goals_km: editForm.goals_km?.filter((_, i) => i !== index),
    });
  };

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const displayMember = isEditing ? editForm! : member;
  const displayTeam = isEditing ? editTeam : team;

  return (
    <>

      <section className="py-16 bg-white relative group">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/network" className="inline-flex items-center gap-2 text-secondary-blue hover:underline">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Network Members
            </Link>

            {isAuthenticated && isEditing && (
              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-colors disabled:opacity-50"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>

          {isAuthenticated && !isEditing && (
            <button
              onClick={handleEdit}
              className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
              title="Edit Network Member"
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

          {!isEditing && (
            <div className="mb-10">
              <h1
                className={`text-4xl md:text-5xl font-bold text-gray-900 tracking-tight ${
                  language === "km" && displayMember.name_km ? "font-khmer" : ""
                }`}
              >
                {language === "km" && displayMember.name_km ? displayMember.name_km : displayMember.name}
              </h1>
              {language === "km" && displayMember.name_km && (
                <p className="mt-2 text-lg text-gray-600">{displayMember.name}</p>
              )}
              {language === "en" && displayMember.name_km && (
                <p className="mt-2 text-lg text-gray-600 font-khmer">{displayMember.name_km}</p>
              )}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {isEditing ? (
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-sm font-semibold text-gray-700">Organization Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40]"
                      disabled={isUploadingImage}
                    />
                  </label>
                  {editForm?.image_url && (
                    <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                      <Image src={editForm.image_url} alt={editForm.name} fill className="object-cover" />
                    </div>
                  )}
                </div>
              ) : (
                displayMember.image_url && (
                  <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                    <Image src={displayMember.image_url} alt={displayMember.name} fill className="object-cover" />
                  </div>
                )
              )}

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {isEditing ? "Edit About Section" : "About"}
                </h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Name (English)</span>
                      <input
                        type="text"
                        value={editForm?.name || ""}
                        onChange={(e) => setEditForm({ ...editForm!, name: e.target.value })}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Name (Khmer)</span>
                      <input
                        type="text"
                        value={editForm?.name_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, name_km: e.target.value })}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent font-khmer"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Description (English)</span>
                      <textarea
                        value={editForm?.description || ""}
                        onChange={(e) => setEditForm({ ...editForm!, description: e.target.value })}
                        rows={4}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Description (Khmer)</span>
                      <textarea
                        value={editForm?.description_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, description_km: e.target.value })}
                        rows={4}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent font-khmer"
                      />
                    </label>
                  </div>
                ) : language === "km" && displayMember.description_km ? (
                  <p className="text-gray-700 leading-relaxed font-khmer">{displayMember.description_km}</p>
                ) : (
                  displayMember.description && (
                    <p className="text-gray-700 leading-relaxed">{displayMember.description}</p>
                  )
                )}
              </div>

              {(displayMember.vision || isEditing) && (
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {isEditing ? "Edit Vision" : "Vision"}
                  </h2>
                  {isEditing ? (
                    <div className="space-y-4">
                      <label className="block">
                        <span className="text-sm font-semibold text-gray-700">Vision (English)</span>
                        <textarea
                          value={editForm?.vision || ""}
                          onChange={(e) => setEditForm({ ...editForm!, vision: e.target.value })}
                          rows={3}
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="text-sm font-semibold text-gray-700">Vision (Khmer)</span>
                        <textarea
                          value={editForm?.vision_km || ""}
                          onChange={(e) => setEditForm({ ...editForm!, vision_km: e.target.value })}
                          rows={3}
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent font-khmer"
                        />
                      </label>
                    </div>
                  ) : language === "km" && displayMember.vision_km ? (
                    <p className="text-gray-700 leading-relaxed font-khmer">{displayMember.vision_km}</p>
                  ) : (
                    displayMember.vision && (
                      <p className="text-gray-700 leading-relaxed">{displayMember.vision}</p>
                    )
                  )}
                </div>
              )}

              {(displayMember.goals && displayMember.goals.length > 0) || isEditing ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">{isEditing ? "Edit Goals" : "Goals"}</h2>
                    {isEditing && (
                      <button
                        onClick={handleAddGoal}
                        className="px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-[#0d8a40]"
                      >
                        + Add Goal
                      </button>
                    )}
                  </div>
                  {isEditing ? (
                    <div className="space-y-4">
                      {(editForm?.goals || []).map((goal, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-semibold text-gray-600">Goal {index + 1}</span>
                            <button
                              onClick={() => handleRemoveGoal(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                          <label className="block">
                            <span className="text-sm text-gray-700">English</span>
                            <input
                              type="text"
                              value={goal}
                              onChange={(e) => handleUpdateGoal(index, e.target.value, false)}
                              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent"
                            />
                          </label>
                          <label className="block">
                            <span className="text-sm text-gray-700">Khmer</span>
                            <input
                              type="text"
                              value={editForm?.goals_km?.[index] || ""}
                              onChange={(e) => handleUpdateGoal(index, e.target.value, true)}
                              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent font-khmer"
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {(displayMember.goals || []).map((goal, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <svg
                            className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <div>
                            {language === "km" && displayMember.goals_km && displayMember.goals_km[index] ? (
                              <span className="text-gray-700 font-khmer">{displayMember.goals_km[index]}</span>
                            ) : (
                              <span className="text-gray-700">{goal}</span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}

              {(displayMember.target_area || isEditing) && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {isEditing ? "Edit Target Area" : "Target Area"}
                  </h2>
                  {isEditing ? (
                    <div className="space-y-4">
                      <label className="block">
                        <span className="text-sm font-semibold text-gray-700">Target Area (English)</span>
                        <input
                          type="text"
                          value={editForm?.target_area || ""}
                          onChange={(e) => setEditForm({ ...editForm!, target_area: e.target.value })}
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="text-sm font-semibold text-gray-700">Target Area (Khmer)</span>
                        <input
                          type="text"
                          value={editForm?.target_area_km || ""}
                          onChange={(e) => setEditForm({ ...editForm!, target_area_km: e.target.value })}
                          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-blue focus:border-transparent font-khmer"
                        />
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 text-gray-700">
                      <svg
                        className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <div>
                        {language === "km" && displayMember.target_area_km ? (
                          <p className="font-khmer">{displayMember.target_area_km}</p>
                        ) : (
                          <p>{displayMember.target_area}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(displayTeam.length > 0 || isEditing) && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {isEditing ? "Edit Team Structure" : "Team Structure"}
                    </h2>
                    {isEditing && (
                      <button
                        onClick={handleAddTeamMember}
                        className="px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-[#0d8a40]"
                      >
                        + Add Member
                      </button>
                    )}
                  </div>
                  {isEditing ? (
                    <div className="space-y-4">
                      {editTeam.map((teamMember, index) => (
                        <div key={teamMember.id} className="border border-gray-200 rounded-lg p-4 space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-semibold text-gray-600">Team Member {index + 1}</span>
                            <button
                              onClick={() => handleRemoveTeamMember(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                          <div className="grid md:grid-cols-2 gap-3">
                            <label className="block">
                              <span className="text-sm text-gray-700">Name (English)</span>
                              <input
                                type="text"
                                value={teamMember.name}
                                onChange={(e) => handleUpdateTeamMember(index, "name", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              />
                            </label>
                            <label className="block">
                              <span className="text-sm text-gray-700">Name (Khmer)</span>
                              <input
                                type="text"
                                value={teamMember.name_km || ""}
                                onChange={(e) => handleUpdateTeamMember(index, "name_km", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                              />
                            </label>
                            <label className="block">
                              <span className="text-sm text-gray-700">Gender</span>
                              <select
                                value={teamMember.gender || "male"}
                                onChange={(e) => handleUpdateTeamMember(index, "gender", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                              </select>
                            </label>
                            <label className="block">
                              <span className="text-sm text-gray-700">Sort Order</span>
                              <input
                                type="number"
                                value={teamMember.sort_order}
                                onChange={(e) =>
                                  handleUpdateTeamMember(index, "sort_order", parseInt(e.target.value))
                                }
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              />
                            </label>
                            <label className="block">
                              <span className="text-sm text-gray-700">Position (English)</span>
                              <input
                                type="text"
                                value={teamMember.position}
                                onChange={(e) => handleUpdateTeamMember(index, "position", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              />
                            </label>
                            <label className="block">
                              <span className="text-sm text-gray-700">Position (Khmer)</span>
                              <input
                                type="text"
                                value={teamMember.position_km || ""}
                                onChange={(e) => handleUpdateTeamMember(index, "position_km", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                              />
                            </label>
                            <label className="block md:col-span-2">
                              <span className="text-sm text-gray-700">Notes (English)</span>
                              <input
                                type="text"
                                value={teamMember.notes || ""}
                                onChange={(e) => handleUpdateTeamMember(index, "notes", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              />
                            </label>
                            <label className="block md:col-span-2">
                              <span className="text-sm text-gray-700">Notes (Khmer)</span>
                              <input
                                type="text"
                                value={teamMember.notes_km || ""}
                                onChange={(e) => handleUpdateTeamMember(index, "notes_km", e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                              {language === "km" ? "ឈ្មោះ" : "Name"}
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                              {language === "km" ? "ភេទ" : "Gender"}
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                              {language === "km" ? "តួនាទី" : "Position"}
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                              {language === "km" ? "ផ្សេងៗ" : "Notes"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {displayTeam.map((teamMember) => (
                            <tr key={teamMember.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4">
                                {language === "km" && teamMember.name_km ? (
                                  <div className="text-sm font-medium text-gray-900 font-khmer">
                                    {teamMember.name_km}
                                  </div>
                                ) : (
                                  <div className="text-sm font-medium text-gray-900">{teamMember.name}</div>
                                )}
                              </td>
                              <td className="px-6 py-4">
                                <span className="text-sm text-gray-700 capitalize">
                                  {language === "km"
                                    ? teamMember.gender === "male"
                                      ? "ប្រុស"
                                      : teamMember.gender === "female"
                                        ? "ស្រី"
                                        : "-"
                                    : teamMember.gender || "-"}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                {language === "km" && teamMember.position_km ? (
                                  <div className="text-sm font-medium text-gray-900 font-khmer">
                                    {teamMember.position_km}
                                  </div>
                                ) : (
                                  <div className="text-sm font-medium text-gray-900">{teamMember.position}</div>
                                )}
                              </td>
                              <td className="px-6 py-4">
                                {language === "km" && teamMember.notes_km ? (
                                  <div className="text-sm text-gray-700 font-khmer">{teamMember.notes_km}</div>
                                ) : teamMember.notes ? (
                                  <div className="text-sm text-gray-700">{teamMember.notes}</div>
                                ) : (
                                  "-"
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Info</h3>
                {isEditing ? (
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Member Type</span>
                      <select
                        value={editForm?.member_type || "network-member"}
                        onChange={(e) => setEditForm({ ...editForm!, member_type: e.target.value as 'network-member' | 'child-youth-club' })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="network-member">Network Member</option>
                        <option value="child-youth-club">Child & Youth Club</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Province (English)</span>
                      <input
                        type="text"
                        value={editForm?.province || ""}
                        onChange={(e) => setEditForm({ ...editForm!, province: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Province (Khmer)</span>
                      <input
                        type="text"
                        value={editForm?.province_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, province_km: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Category (English)</span>
                      <input
                        type="text"
                        value={editForm?.category || ""}
                        onChange={(e) => setEditForm({ ...editForm!, category: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Category (Khmer)</span>
                      <input
                        type="text"
                        value={editForm?.category_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, category_km: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Country (English)</span>
                      <input
                        type="text"
                        value={editForm?.country || ""}
                        onChange={(e) => setEditForm({ ...editForm!, country: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Country (Khmer)</span>
                      <input
                        type="text"
                        value={editForm?.country_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, country_km: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Focus areas (English)</span>
                      <textarea
                        value={editForm?.focus || ""}
                        onChange={(e) => setEditForm({ ...editForm!, focus: e.target.value })}
                        rows={3}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Focus areas (Khmer)</span>
                      <textarea
                        value={editForm?.focus_km || ""}
                        onChange={(e) => setEditForm({ ...editForm!, focus_km: e.target.value })}
                        rows={3}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-khmer"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700">Contact Email</span>
                      <input
                        type="email"
                        value={editForm?.contact_email || ""}
                        onChange={(e) => setEditForm({ ...editForm!, contact_email: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </label>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Member Type</div>
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm inline-block">
                        {displayMember.member_type === 'child-youth-club' ? 'Child & Youth Club' : 'Network Member'}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Province</div>
                      <span
                        className={`px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm inline-block ${
                          language === "km" && displayMember.province_km ? "font-khmer" : ""
                        }`}
                      >
                        {language === "km" && displayMember.province_km
                          ? displayMember.province_km
                          : displayMember.province}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Category</div>
                      <span
                        className={`px-3 py-1 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-sm inline-block ${
                          language === "km" && displayMember.category_km ? "font-khmer" : ""
                        }`}
                      >
                        {language === "km" && displayMember.category_km
                          ? displayMember.category_km
                          : displayMember.category}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Country</div>
                      <p
                        className={`text-gray-900 font-medium ${
                          language === "km" && displayMember.country_km ? "font-khmer" : ""
                        }`}
                      >
                        {language === "km" && displayMember.country_km
                          ? displayMember.country_km
                          : displayMember.country}
                      </p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Focus Areas</div>
                      <p
                        className={`text-gray-900 ${
                          language === "km" && displayMember.focus_km ? "font-khmer" : ""
                        }`}
                      >
                        {language === "km" && displayMember.focus_km ? displayMember.focus_km : displayMember.focus}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-gray-200">
                      <div className="text-sm text-gray-500 mb-2">Contact</div>
                      <a
                        href={`mailto:${displayMember.contact_email}`}
                        className="text-secondary-blue hover:underline text-sm font-medium inline-flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        Send Email
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
