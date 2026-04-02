"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import SectionHeading from "@/components/SectionHeading";
import type { NetworkMember } from "@/types/network";

interface NetworkMembersListProps {
  members: NetworkMember[];
  provinces: string[];
  categories: string[];
  memberType?: "network-member" | "child-youth-club";
  title?: string;
  eyebrow?: string;
  subtitle?: string;
}

function slugify(text: string): string {
  const s = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || `member-${Date.now()}`;
}

export default function NetworkMembersList({
  members,
  provinces = [],
  categories = [],
  memberType,
  title,
  eyebrow,
  subtitle,
}: NetworkMembersListProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [localMembers, setLocalMembers] = useState<NetworkMember[]>(members);
  const [isEditing, setIsEditing] = useState(false);
  const [editingMember, setEditingMember] = useState<NetworkMember | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingCardImage, setIsUploadingCardImage] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window === "undefined") return "en";
    return (localStorage.getItem("language") as "en" | "km") || "en";
  });

  useEffect(() => {
    setLocalMembers(members);
  }, [members]);

  const q = searchQuery.trim().toLowerCase();
  const filteredMembers = useMemo(() => {
    return localMembers.filter((member) => {
      const matchesType = !memberType || member.member_type === memberType;

      const matchesSearch =
        q === "" ||
        member.name.toLowerCase().includes(q) ||
        (member.name_km && member.name_km.toLowerCase().includes(q)) ||
        member.country.toLowerCase().includes(q) ||
        (member.country_km && member.country_km.toLowerCase().includes(q)) ||
        member.focus.toLowerCase().includes(q) ||
        (member.focus_km && member.focus_km.toLowerCase().includes(q)) ||
        member.province.toLowerCase().includes(q) ||
        (member.province_km && member.province_km.toLowerCase().includes(q)) ||
        member.category.toLowerCase().includes(q) ||
        (member.category_km && member.category_km.toLowerCase().includes(q));

      const matchesProvince = selectedProvince === "all" || member.province === selectedProvince;
      const matchesCategory = selectedCategory === "all" || member.category === selectedCategory;

      return matchesType && matchesSearch && matchesProvince && matchesCategory;
    });
  }, [localMembers, memberType, q, selectedProvince, selectedCategory]);

  const isKhmer = language === "km";

  const provinceOptionLabel = (value: string) => {
    if (value === "all") return isKhmer ? "គ្រប់ខេត្ត" : "All Provinces";
    if (isKhmer) {
      const m = localMembers.find((x) => x.province === value);
      return m?.province_km || value;
    }
    return value;
  };

  const categoryOptionLabel = (value: string) => {
    if (value === "all") return isKhmer ? "គ្រប់ប្រភេទ" : "All Categories";
    if (isKhmer) {
      const m = localMembers.find((x) => x.category === value);
      return m?.category_km || value;
    }
    return value;
  };

  const isClubs = memberType === "child-youth-club";
  const defaultMemberType: "network-member" | "child-youth-club" = memberType || "network-member";

  useEffect(() => {
    const handleLanguageChange = (e: CustomEvent<"en" | "km">) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setIsAuthenticated(!!user);
    };
    checkAuth();
  }, []);

  const handleEnterEditMode = () => setIsEditing(true);

  const handleDone = () => {
    setIsEditing(false);
    setEditingMember(null);
    setIsAdding(false);
  };

  const handleEditMember = (member: NetworkMember) => {
    setEditingMember({ ...member });
    setIsAdding(false);
  };

  const handleAddNew = () => {
    const id = `new-${Date.now()}`;
    setEditingMember({
      id,
      slug: "",
      name: "",
      name_km: "",
      province: "",
      province_km: "",
      category: "",
      category_km: "",
      country: "",
      country_km: "",
      focus: "",
      focus_km: "",
      contact_email: "",
      image_url: undefined,
      member_type: defaultMemberType,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    setIsAdding(true);
  };

  const handleDeleteMember = async (member: NetworkMember) => {
    if (!confirm(`Delete "${member.name}"? This cannot be undone.`)) return;
    const supabase = createClient();
    try {
      const { error } = await supabase.from("network_members").delete().eq("id", member.id);
      if (error) throw error;
      setLocalMembers((prev) => prev.filter((m) => m.id !== member.id));
      router.refresh();
    } catch (e) {
      console.error(e);
      alert("Failed to delete member.");
    }
  };

  const handleSaveMember = async () => {
    if (!editingMember) return;
    const supabase = createClient();
    const {
      name,
      province,
      category,
      country,
      focus,
      contact_email,
    } = editingMember;
    if (!name?.trim() || !province?.trim() || !category?.trim() || !country?.trim() || !focus?.trim() || !contact_email?.trim()) {
      alert("Please fill in all required fields (name, province, category, country, focus, contact email).");
      return;
    }

    setIsSaving(true);
    try {
      if (isAdding || editingMember.id.startsWith("new-")) {
        const baseSlug = editingMember.slug?.trim() || slugify(name);
        const uniqueSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 8)}`;
        const { data, error } = await supabase
          .from("network_members")
          .insert({
            slug: uniqueSlug,
            name: name.trim(),
            name_km: editingMember.name_km?.trim() || null,
            province: province.trim(),
            province_km: editingMember.province_km?.trim() || null,
            category: category.trim(),
            category_km: editingMember.category_km?.trim() || null,
            country: country.trim(),
            country_km: editingMember.country_km?.trim() || null,
            focus: focus.trim(),
            focus_km: editingMember.focus_km?.trim() || null,
            contact_email: contact_email.trim(),
            member_type: editingMember.member_type,
            image_url: editingMember.image_url?.trim() || null,
          })
          .select()
          .single();
        if (error) throw error;
        if (data) setLocalMembers((prev) => [...prev, data as NetworkMember]);
      } else {
        const { error } = await supabase
          .from("network_members")
          .update({
            name: name.trim(),
            name_km: editingMember.name_km?.trim() || null,
            province: province.trim(),
            province_km: editingMember.province_km?.trim() || null,
            category: category.trim(),
            category_km: editingMember.category_km?.trim() || null,
            country: country.trim(),
            country_km: editingMember.country_km?.trim() || null,
            focus: focus.trim(),
            focus_km: editingMember.focus_km?.trim() || null,
            contact_email: contact_email.trim(),
            member_type: editingMember.member_type,
            image_url: editingMember.image_url?.trim() || null,
          })
          .eq("id", editingMember.id);
        if (error) throw error;
        setLocalMembers((prev) =>
          prev.map((m) =>
            m.id === editingMember.id
              ? { ...m, ...editingMember, name: name.trim(), image_url: editingMember.image_url?.trim() || undefined }
              : m
          )
        );
      }
      setEditingMember(null);
      setIsAdding(false);
      router.refresh();
    } catch (e) {
      console.error(e);
      alert("Failed to save. Check fields and try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const updateEditing = (patch: Partial<NetworkMember>) => {
    if (!editingMember) return;
    setEditingMember({ ...editingMember, ...patch });
  };

  const handleMemberImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingMember) return;
    setIsUploadingCardImage(true);
    const supabase = createClient();
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `network-members/${fileName}`;
      const { error: uploadError } = await supabase.storage.from("public-images").upload(filePath, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from("public-images").getPublicUrl(filePath);
      updateEditing({ image_url: publicUrl });
    } catch (err) {
      console.error(err);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsUploadingCardImage(false);
      e.target.value = "";
    }
  };

  return (
    <>
      <section
        className={`relative group overflow-hidden ${
          memberType === "child-youth-club"
            ? "py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50"
            : "py-20 bg-white"
        }`}
      >
        {isAuthenticated && !isEditing && (
          <button
            type="button"
            onClick={handleEnterEditMode}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
            title={isClubs ? (isKhmer ? "កែប្រែក្លិប" : "Edit child & youth clubs") : (isKhmer ? "កែប្រែសមាជិកបណ្តាញ" : "Edit network members")}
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
              type="button"
              onClick={handleDone}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
            >
              Done
            </button>
          </div>
        )}

        <div className="mx-auto max-w-7xl px-6">
          {(title || eyebrow || subtitle) && (
            <SectionHeading align="left" eyebrow={eyebrow} title={title || ""} subtitle={subtitle} />
          )}

          {/* <div className="max-w-4xl mx-auto mb-12">
            <div className="flex gap-4 items-end">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder={
                    isKhmer
                      ? "ស្វែងរកតាមឈ្មោះ ប្រទេស ឬតំបន់ផ្តោត..."
                      : "Search by organization name, country, or focus area..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full px-6 py-4 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900 ${isKhmer ? "font-khmer placeholder:font-khmer" : ""}`}
                />
                <svg
                  className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <div className="w-56">
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                  {provinces.map((province) => (
                    <option key={province} value={province}>
                      {provinceOptionLabel(province)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-56">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {categoryOptionLabel(category)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div> */}

          {isEditing && (
            <div className="flex justify-center mb-8">
              <button
                type="button"
                onClick={handleAddNew}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold shadow-lg"
              >
                + Add {isClubs ? "Child & Youth Club" : "Network Member"}
              </button>
            </div>
          )}

          {/* <div className="mb-8 text-center">
            <p className={`text-gray-600 ${isKhmer ? "font-khmer" : ""}`}>
              {isKhmer ? (
                <>
                  បង្ហាញ <span className="font-semibold text-gray-900">{filteredMembers.length}</span>{" "}
                  {isClubs ? "ក្លិប" : "សមាជិកបណ្តាញ"}
                </>
              ) : (
                <>
                  Showing <span className="font-semibold text-gray-900">{filteredMembers.length}</span>{" "}
                  {isClubs ? "child & youth clubs" : "network members"}
                </>
              )}
            </p>
          </div> */}

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {filteredMembers.map((member) => (
              <div key={member.id} className="relative flex h-full min-h-0 flex-col">
                {isEditing && (
                  <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                    <button
                      type="button"
                      onClick={() => handleEditMember(member)}
                      className="p-2 bg-primary text-white rounded-full shadow-lg hover:bg-[#0d8a40] transition-all"
                      title="Edit"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMember(member)}
                      className="p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
                      title="Delete"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                )}
                <Link
                  href={`/network/${member.slug}`}
                  className={`bg-white rounded-xl shadow-md border border-gray-100 p-8 hover:shadow-xl transition-shadow flex h-full min-h-0 flex-1 flex-col ${
                    isEditing ? "pointer-events-none" : ""
                  }`}
                  aria-disabled={isEditing}
                >
                  <div className="flex items-start justify-between mb-4 gap-1">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gradient-to-br from-primary/20 to-secondary-green/20 ring-1 ring-gray-100 mr-4">
                      {member.image_url ? (
                        <Image
                          src={member.image_url}
                          alt={isKhmer && member.name_km ? member.name_km : member.name}
                          width={48}
                          height={48}
                          className="object-cover w-full h-full"
                          sizes="48px"
                        />
                      ) : null}
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`text-xl font-bold text-gray-900 mb-2 ${isKhmer && member.name_km ? "font-khmer" : ""}`}
                      >
                        {isKhmer && member.name_km ? member.name_km : member.name}
                      </h3>
                      <p className={`text-sm text-gray-600 ${isKhmer && member.name_km ? "font-khmer" : ""} mb-2`}>{isKhmer && member.name_km ? member.name_km : member.name}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span
                          className={`px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs ${
                            isKhmer && member.province_km ? "font-khmer" : ""
                          }`}
                        >
                          {isKhmer && member.province_km ? member.province_km : member.province}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-xs ${
                            isKhmer && member.category_km ? "font-khmer" : ""
                          }`}
                        >
                          {isKhmer && member.category_km ? member.category_km : member.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm mb-4">
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5"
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
                      <span className={`text-gray-600 ${isKhmer && member.country_km ? "font-khmer" : ""}`}>
                        {isKhmer && member.country_km ? member.country_km : member.country}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      <span className={`text-gray-600 ${isKhmer && member.focus_km ? "font-khmer" : ""}`}>
                        {isKhmer && member.focus_km ? member.focus_km : member.focus}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <p className={`text-gray-600 ${isKhmer ? "font-khmer" : ""}`}>
                {isKhmer
                  ? "រកមិនឃើញសមាជិកដែលត្រូវនឹងលក្ខខណ្ឌស្វែងរកទេ។"
                  : "No members found matching your search criteria."}
              </p>
            </div>
          )}
        </div>
      </section>

      {editingMember && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-2">
                {isAdding ? `Add ${isClubs ? "Child & Youth Club" : "Network Member"}` : "Edit network member"}
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Card fields and list photo — open the profile page for full content and team. The same image appears on the profile.
              </p>

              <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                <div>
                  <label className="block text-sm font-semibold mb-2">Organization photo</label>
                  <p className="text-xs text-gray-500 mb-2">Shown on this card and on the member profile page.</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-secondary-green/20 ring-1 ring-gray-200 flex-shrink-0">
                      {editingMember.image_url ? (
                        <Image
                          src={editingMember.image_url}
                          alt={editingMember.name ? `${editingMember.name} logo` : "Organization preview"}
                          width={64}
                          height={64}
                          className="object-cover w-full h-full"
                          sizes="64px"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMemberImageUpload}
                        disabled={isUploadingCardImage}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-[#0d8a40]"
                      />
                      {isUploadingCardImage && <span className="text-xs text-primary">Uploading…</span>}
                      {editingMember.image_url && (
                        <button
                          type="button"
                          onClick={() => updateEditing({ image_url: undefined })}
                          className="text-sm text-red-600 hover:underline self-start"
                          disabled={isUploadingCardImage}
                        >
                          Remove photo
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name (English) *</label>
                    <input
                      type="text"
                      value={editingMember.name}
                      onChange={(e) => updateEditing({ name: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name (Khmer)</label>
                    <input
                      type="text"
                      value={editingMember.name_km || ""}
                      onChange={(e) => updateEditing({ name_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    />
                  </div>
                </div>

                {isAdding && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">URL slug (optional)</label>
                    <input
                      type="text"
                      value={editingMember.slug}
                      onChange={(e) => updateEditing({ slug: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                      placeholder="Leave empty to auto-generate from name"
                    />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Province (English) *</label>
                    <input
                      type="text"
                      value={editingMember.province}
                      onChange={(e) => updateEditing({ province: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Province (Khmer)</label>
                    <input
                      type="text"
                      value={editingMember.province_km || ""}
                      onChange={(e) => updateEditing({ province_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category (English) *</label>
                    <input
                      type="text"
                      value={editingMember.category}
                      onChange={(e) => updateEditing({ category: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category (Khmer)</label>
                    <input
                      type="text"
                      value={editingMember.category_km || ""}
                      onChange={(e) => updateEditing({ category_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Country (English) *</label>
                    <input
                      type="text"
                      value={editingMember.country}
                      onChange={(e) => updateEditing({ country: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Country (Khmer)</label>
                    <input
                      type="text"
                      value={editingMember.country_km || ""}
                      onChange={(e) => updateEditing({ country_km: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Focus (English) *</label>
                  <textarea
                    value={editingMember.focus}
                    onChange={(e) => updateEditing({ focus: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Focus (Khmer)</label>
                  <textarea
                    value={editingMember.focus_km || ""}
                    onChange={(e) => updateEditing({ focus_km: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none font-khmer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Member type *</label>
                  <select
                    value={editingMember.member_type}
                    onChange={(e) =>
                      updateEditing({
                        member_type: e.target.value as "network-member" | "child-youth-club",
                      })
                    }
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option value="network-member">Network Member</option>
                    <option value="child-youth-club">Child & Youth Club</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Contact email *</label>
                  <input
                    type="email"
                    value={editingMember.contact_email}
                    onChange={(e) => updateEditing({ contact_email: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>

                {!isAdding && (
                  <p className="text-sm text-gray-600">
                    Profile URL:{" "}
                    <Link
                      href={`/network/${editingMember.slug}`}
                      className="text-secondary-blue hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      /network/{editingMember.slug}
                    </Link>
                  </p>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setEditingMember(null);
                    setIsAdding(false);
                  }}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveMember}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : isAdding ? "Add member" : "Save changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
