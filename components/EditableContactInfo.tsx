"use client";

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import SectionHeading from "@/components/SectionHeading";
import { useSiteLanguage } from "@/lib/useSiteLanguage";
import { createBrowserClient } from "@supabase/ssr";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faFacebook,
  faXTwitter,
  faInstagram,
  faLinkedin,
  faYoutube,
  faTiktok,
  faTelegram,
  faWhatsapp,
  faPinterest,
  faSnapchat,
  faThreads,
  faDiscord,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faLink } from "@fortawesome/free-solid-svg-icons";

const SOCIAL_ICON_MAP: Record<string, IconDefinition> = {
  facebook: faFacebook,
  "x-twitter": faXTwitter,
  twitter: faXTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  youtube: faYoutube,
  tiktok: faTiktok,
  telegram: faTelegram,
  whatsapp: faWhatsapp,
  pinterest: faPinterest,
  snapchat: faSnapchat,
  threads: faThreads,
  discord: faDiscord,
  github: faGithub,
  link: faLink,
};

interface Office {
  name: string;
  name_km: string;
  address: string;
  phone: string;
  email: string;
}

interface OfficeHour {
  day: string;
  day_km: string;
  hours: string;
  hours_km: string;
}

interface Department {
  dept: string;
  dept_km: string;
  email: string;
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

interface ContactContent {
  id: string;
  offices: Office[];
  office_hours: OfficeHour[];
  emergency_text: string;
  emergency_text_km: string;
  departments: Department[];
  social_heading: string;
  social_heading_km: string;
  social_description: string;
  social_description_km: string;
  social_links: SocialLink[];
}

export default function EditableContactInfo() {
  const [content, setContent] = useState<ContactContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<ContactContent | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSendingForm, setIsSendingForm] = useState(false);
  const [formError, setFormError] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const language = useSiteLanguage();
  const isKhmer = language === "km";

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
    const res = await fetch("/api/contact-info");
    if (res.ok) {
      const data = await res.json();
      setContent(data);
      setEditForm(data);
    }
  };

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(content);
  };

  const handleSave = async () => {
    if (!editForm) return;
    setIsSaving(true);
    try {
      const res = await fetch("/api/contact-info", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (res.ok) {
        const updated = await res.json();
        setContent(updated);
        setIsEditing(false);
      } else {
        alert("Failed to save changes");
      }
    } catch {
      alert("Failed to save changes");
    } finally {
      setIsSaving(false);
    }
  };

  // --- Edit helpers for arrays ---
  const updateOffice = (idx: number, field: keyof Office, value: string) => {
    if (!editForm) return;
    const offices = [...editForm.offices];
    offices[idx] = { ...offices[idx], [field]: value };
    setEditForm({ ...editForm, offices });
  };

  const addOffice = () => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      offices: [...editForm.offices, { name: "", name_km: "", address: "", phone: "", email: "" }],
    });
  };

  const removeOffice = (idx: number) => {
    if (!editForm) return;
    setEditForm({ ...editForm, offices: editForm.offices.filter((_, i) => i !== idx) });
  };

  const updateHour = (idx: number, field: keyof OfficeHour, value: string) => {
    if (!editForm) return;
    const office_hours = [...editForm.office_hours];
    office_hours[idx] = { ...office_hours[idx], [field]: value };
    setEditForm({ ...editForm, office_hours });
  };

  const addHour = () => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      office_hours: [...editForm.office_hours, { day: "", day_km: "", hours: "", hours_km: "" }],
    });
  };

  const removeHour = (idx: number) => {
    if (!editForm) return;
    setEditForm({ ...editForm, office_hours: editForm.office_hours.filter((_, i) => i !== idx) });
  };

  const updateDept = (idx: number, field: keyof Department, value: string) => {
    if (!editForm) return;
    const departments = [...editForm.departments];
    departments[idx] = { ...departments[idx], [field]: value };
    setEditForm({ ...editForm, departments });
  };

  const addDept = () => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      departments: [...editForm.departments, { dept: "", dept_km: "", email: "" }],
    });
  };

  const removeDept = (idx: number) => {
    if (!editForm) return;
    setEditForm({ ...editForm, departments: editForm.departments.filter((_, i) => i !== idx) });
  };

  const updateSocial = (idx: number, field: keyof SocialLink, value: string) => {
    if (!editForm) return;
    const social_links = [...editForm.social_links];
    social_links[idx] = { ...social_links[idx], [field]: value };
    setEditForm({ ...editForm, social_links });
  };

  const addSocial = () => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      social_links: [...editForm.social_links, { name: "", url: "#", icon: "link" }],
    });
  };

  const removeSocial = (idx: number) => {
    if (!editForm) return;
    setEditForm({ ...editForm, social_links: editForm.social_links.filter((_, i) => i !== idx) });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setIsSendingForm(true);
    setFormError(false);
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setFormError(true);
    } finally {
      setIsSendingForm(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-2xl shadow-lg">
          <div className="w-20 h-20 rounded-full bg-secondary-green/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-secondary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{isKhmer ? "សារត្រូវបានផ្ញើដោយជោគជ័យ" : "Message Sent Successfully"}</h2>
          <p className="text-gray-600 mb-8">
            {isKhmer ? "សូមអរគុណដែលបានទាក់ទងមកពួកយើង! យើងនឹងឆ្លើយតបក្នុងរយៈពេល ១-២ ថ្ងៃធ្វើការ។" : "Thank you for contacting us! We'll get back to you within 1-2 business days."}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            {isKhmer ? "ផ្ញើសារមួយទៀត" : "Send Another Message"}
          </button>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <>
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded-lg animate-pulse w-1/3" />
              <div className="h-40 bg-gray-200 rounded-xl animate-pulse" />
              <div className="h-40 bg-gray-200 rounded-xl animate-pulse" />
            </div>
          </div>
        </section>
      </>
    );
  }

  const d = isEditing ? editForm! : content;

  const deptIcons = [
    "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
  ];

  return (
    <>
      <div className="flex flex-col lg:flex-row">
        {/* Contact Form */}
        <section className="py-16 lg:py-20 bg-white w-full lg:w-1/2">
            <div className="mx-auto max-w-xl lg:max-w-none px-6 lg:px-10">
            <SectionHeading align="left" title={isKhmer ? "ផ្ញើសារមកពួកយើង" : "Send Us a Message"} />
            <form ref={formRef} onSubmit={handleFormSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-lg">
                <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">{isKhmer ? "ឈ្មោះពេញ *" : "Full Name *"}</label>
                <input
                    type="text"
                    name="from_name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{isKhmer ? "អ៊ីមែល *" : "Email *"}</label>
                    <input
                    type="email"
                    name="from_email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{isKhmer ? "ទូរស័ព្ទ" : "Phone"}</label>
                    <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                </div>
                </div>

                <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">{isKhmer ? "ប្រធានបទ *" : "Subject *"}</label>
                <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                    <option value="">{isKhmer ? "ជ្រើសរើសប្រធានបទ" : "Select a subject"}</option>
                    <option value="General Inquiry">{isKhmer ? "សំណួរទូទៅ" : "General Inquiry"}</option>
                    <option value="Donation Questions">{isKhmer ? "សំណួរអំពីការបរិច្ចាគ" : "Donation Questions"}</option>
                    <option value="Volunteer Opportunities">{isKhmer ? "ឱកាសស្ម័គ្រចិត្ត" : "Volunteer Opportunities"}</option>
                    <option value="Partnership Inquiry">{isKhmer ? "សំណួរអំពីភាពជាដៃគូ" : "Partnership Inquiry"}</option>
                    <option value="Media & Press">{isKhmer ? "ប្រព័ន្ធផ្សព្វផ្សាយ និងសារព័ត៌មាន" : "Media & Press"}</option>
                    <option value="Program Information">{isKhmer ? "ព័ត៌មានកម្មវិធី" : "Program Information"}</option>
                    <option value="Other">{isKhmer ? "ផ្សេងទៀត" : "Other"}</option>
                </select>
                </div>

                <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">{isKhmer ? "សារ *" : "Message *"}</label>
                <textarea
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
                />
                </div>

                {formError && (
                <p className="mb-4 text-sm text-red-600 text-center">
                    {isKhmer ? "ការផ្ញើបានបរាជ័យ។ សូមព្យាយាមម្ដងទៀត។" : "Failed to send. Please try again."}
                </p>
                )}

                <button
                type="submit"
                disabled={isSendingForm}
                className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue disabled:opacity-60 disabled:cursor-not-allowed"
                >
                {isSendingForm ? (isKhmer ? "កំពុងផ្ញើ..." : "Sending...") : (isKhmer ? "ផ្ញើសារ" : "Send Message")}
                </button>
            </form>
            </div>
        </section>

        {/* Offices & Office Hours */}
        <section className="py-16 lg:py-20 bg-gray-50 lg:bg-white w-full lg:w-1/2 relative group">
            {isAuthenticated && !isEditing && (
            <button
                onClick={handleEdit}
                className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all opacity-0 group-hover:opacity-100"
                title="Edit Contact Info"
            >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            </button>
            )}

            {isEditing && (
            <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button onClick={handleCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all" disabled={isSaving}>
                Cancel
                </button>
                <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all disabled:opacity-50" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save"}
                </button>
            </div>
            )}

            <div className="mx-auto max-w-xl lg:max-w-none px-6 lg:px-10">
            {isEditing ? (
                <div className="space-y-8">
                {/* ===== OFFICES EDIT ===== */}
                <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Offices</h3>
                    {editForm!.offices.map((office, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 mb-4 border border-gray-200 relative">
                        <button onClick={() => removeOffice(idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm">✕</button>
                        <div className="grid md:grid-cols-2 gap-3 mb-3">
                        <input placeholder="Office Name (EN)" value={office.name} onChange={(e) => updateOffice(idx, "name", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Office Name (KM)" value={office.name_km} onChange={(e) => updateOffice(idx, "name_km", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                        <textarea placeholder="Address (use newlines for multi-line)" value={office.address} onChange={(e) => updateOffice(idx, "address", e.target.value)} className="w-full px-3 py-2 border rounded-lg mb-3 resize-none" rows={3} />
                        <div className="grid md:grid-cols-2 gap-3">
                        <input placeholder="Phone" value={office.phone} onChange={(e) => updateOffice(idx, "phone", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Email" value={office.email} onChange={(e) => updateOffice(idx, "email", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                    </div>
                    ))}
                    <button onClick={addOffice} className="px-4 py-2 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-100 w-full">+ Add Office</button>
                </div>

                {/* ===== OFFICE HOURS EDIT ===== */}
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Office Hours</h3>
                    {editForm!.office_hours.map((hour, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 mb-3 border border-gray-200 relative">
                        <button onClick={() => removeHour(idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm">✕</button>
                        <div className="grid md:grid-cols-2 gap-3 mb-2">
                        <input placeholder="Day (EN)" value={hour.day} onChange={(e) => updateHour(idx, "day", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Day (KM)" value={hour.day_km} onChange={(e) => updateHour(idx, "day_km", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                        <div className="grid md:grid-cols-2 gap-3">
                        <input placeholder="Hours (EN)" value={hour.hours} onChange={(e) => updateHour(idx, "hours", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Hours (KM)" value={hour.hours_km} onChange={(e) => updateHour(idx, "hours_km", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                    </div>
                    ))}
                    <button onClick={addHour} className="px-4 py-2 border-2 border-dashed border-green-300 text-green-600 rounded-lg hover:bg-green-100 w-full">+ Add Hours Row</button>
                    <div className="mt-4 space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">Emergency Text (EN)</label>
                    <input value={editForm!.emergency_text} onChange={(e) => setEditForm({ ...editForm!, emergency_text: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
                    <label className="block text-sm font-semibold text-gray-700">Emergency Text (KM)</label>
                    <input value={editForm!.emergency_text_km} onChange={(e) => setEditForm({ ...editForm!, emergency_text_km: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
                    </div>
                </div>

                {/* ===== DEPARTMENTS EDIT ===== */}
                <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Departments</h3>
                    {editForm!.departments.map((dept, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 mb-3 border border-gray-200 relative">
                        <button onClick={() => removeDept(idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm">✕</button>
                        <div className="grid md:grid-cols-3 gap-3">
                        <input placeholder="Department (EN)" value={dept.dept} onChange={(e) => updateDept(idx, "dept", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Department (KM)" value={dept.dept_km} onChange={(e) => updateDept(idx, "dept_km", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Email" value={dept.email} onChange={(e) => updateDept(idx, "email", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                    </div>
                    ))}
                    <button onClick={addDept} className="px-4 py-2 border-2 border-dashed border-purple-300 text-purple-600 rounded-lg hover:bg-purple-100 w-full">+ Add Department</button>
                </div>

                {/* ===== SOCIAL MEDIA EDIT ===== */}
                <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Section</h3>
                    <div className="grid md:grid-cols-2 gap-3 mb-4">
                    <input placeholder="Heading (EN)" value={editForm!.social_heading} onChange={(e) => setEditForm({ ...editForm!, social_heading: e.target.value })} className="px-3 py-2 border rounded-lg" />
                    <input placeholder="Heading (KM)" value={editForm!.social_heading_km} onChange={(e) => setEditForm({ ...editForm!, social_heading_km: e.target.value })} className="px-3 py-2 border rounded-lg" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-3 mb-4">
                    <textarea placeholder="Description (EN)" value={editForm!.social_description} onChange={(e) => setEditForm({ ...editForm!, social_description: e.target.value })} className="px-3 py-2 border rounded-lg resize-none" rows={2} />
                    <textarea placeholder="Description (KM)" value={editForm!.social_description_km} onChange={(e) => setEditForm({ ...editForm!, social_description_km: e.target.value })} className="px-3 py-2 border rounded-lg resize-none" rows={2} />
                    </div>
                    <h4 className="font-semibold text-gray-700 mb-3">Social Links</h4>
                    {editForm!.social_links.map((link, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-3 mb-3 border border-gray-200 relative">
                        <button onClick={() => removeSocial(idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm">✕</button>
                        <div className="grid grid-cols-3 gap-3">
                        <input placeholder="Icon (e.g. facebook)" value={link.icon} onChange={(e) => updateSocial(idx, "icon", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="Name" value={link.name} onChange={(e) => updateSocial(idx, "name", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        <input placeholder="URL" value={link.url} onChange={(e) => updateSocial(idx, "url", e.target.value)} className="px-3 py-2 border rounded-lg" />
                        </div>
                    </div>
                    ))}
                    <button onClick={addSocial} className="px-4 py-2 border-2 border-dashed border-orange-300 text-orange-600 rounded-lg hover:bg-orange-100 w-full">+ Add Social Link</button>
                </div>
                </div>
            ) : (
                <>
                {/* ===== DISPLAY: OFFICES ===== */}
                <div className="mb-12">
                    <SectionHeading align="left" title={isKhmer ? "ការិយាល័យរបស់យើង" : "Our Offices"} />
                    <div className="space-y-8">
                    {d.offices.map((office, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-xl p-6">
                        <h3 className="font-bold text-gray-900 mb-4">{isKhmer && office.name_km ? office.name_km : office.name}</h3>
                        <div className="space-y-3 text-gray-600">
                            {office.address && (
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>
                                {office.address.split("\n").map((line, i) => (
                                    <span key={i}>{line}{i < office.address.split("\n").length - 1 && <br />}</span>
                                ))}
                                </span>
                            </div>
                            )}
                            {office.phone && (
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="hover:text-primary">{office.phone}</a>
                            </div>
                            )}
                            {office.email && (
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href={`mailto:${office.email}`} className="hover:text-primary">{office.email}</a>
                            </div>
                            )}
                        </div>
                        </div>
                    ))}
                    </div>
                </div>

                {/* ===== DISPLAY: OFFICE HOURS ===== */}
                <div className="bg-gray-50 rounded-xl p-8">
                    <h3 className="font-bold text-gray-900 mb-4">{isKhmer ? "ម៉ោងធ្វើការ" : "Office Hours"}</h3>
                    <div className="space-y-2 text-gray-600">
                    {d.office_hours.map((hour, idx) => (
                        <div key={idx} className="flex justify-between">
                        <span>{isKhmer && hour.day_km ? hour.day_km : hour.day}:</span>
                        <span className="font-semibold">{isKhmer && hour.hours_km ? hour.hours_km : hour.hours}</span>
                        </div>
                    ))}
                    </div>
                    {d.emergency_text && (
                    <p className="text-sm text-gray-500 mt-4">
                        {isKhmer && d.emergency_text_km ? d.emergency_text_km : d.emergency_text}
                    </p>
                    )}
                </div>
                </>
            )}
            </div>
        </section>
      </div>

      {/* ===== DISPLAY: DEPARTMENTS ===== */}
      {/* {!isEditing && (
        <section className="py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading align="middle" title={isKhmer ? "ទំនាក់ទំនងតាមផ្នែក" : "Reach the Right Team"} />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {d.departments.map((dept, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={deptIcons[idx % deptIcons.length]} />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{isKhmer && dept.dept_km ? dept.dept_km : dept.dept}</h3>
                  <a href={`mailto:${dept.email}`} className="text-secondary-blue text-sm hover:underline">{dept.email}</a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )} */}

      {/* ===== DISPLAY: SOCIAL MEDIA ===== */}
      {!isEditing && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-5xl px-6">
            <div className="bg-gradient-to-br from-primary/5 to-secondary-green/5 rounded-2xl p-8 sm:p-12 text-center border border-primary/20">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                {isKhmer && d.social_heading_km ? d.social_heading_km : d.social_heading}
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {isKhmer && d.social_description_km ? d.social_description_km : d.social_description}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {d.social_links.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    aria-label={social.name}
                  >
                    <FontAwesomeIcon
                        icon={SOCIAL_ICON_MAP[social.icon] ?? faLink}
                        className="w-5 h-5"
                        style={{ width: "1.25rem", height: "1.25rem" }}
                      />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
