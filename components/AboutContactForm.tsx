"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import SectionHeading from "@/components/SectionHeading";
import { useSiteLanguage } from "@/lib/useSiteLanguage";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function AboutContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const language = useSiteLanguage();
  const isKhmer = language === "km";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");
    try {
      const result = await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      console.log("EmailJS success:", result);
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="w-20 h-20 rounded-full bg-secondary-green/10 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-secondary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isKhmer ? "សារត្រូវបានផ្ញើដោយជោគជ័យ" : "Message Sent Successfully"}
            </h2>
            <p className="text-gray-600 mb-8">
              {isKhmer
                ? "សូមអរគុណដែលបានទាក់ទងមកពួកយើង! យើងនឹងឆ្លើយតបក្នុងរយៈពេល ១-២ ថ្ងៃធ្វើការ។"
                : "Thank you for reaching out! We'll get back to you within 1–2 business days."}
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="px-8 py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              {isKhmer ? "ផ្ញើសារមួយទៀត" : "Send Another Message"}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          align="middle"
          title={isKhmer ? "ទំនាក់ទំនងមកពួកយើង" : "Get In Touch"}
        />
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-lg"
        >
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isKhmer ? "ឈ្មោះពេញ *" : "Full Name *"}
            </label>
            <input
              type="text"
              name="from_name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {isKhmer ? "អ៊ីមែល *" : "Email *"}
              </label>
              <input
                type="email"
                name="from_email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {isKhmer ? "ទូរស័ព្ទ" : "Phone"}
              </label>
              <input
                type="tel"
                name="phone"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isKhmer ? "ប្រធានបទ *" : "Subject *"}
            </label>
            <select
              name="subject"
              required
              defaultValue=""
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
            >
              <option value="" disabled>
                {isKhmer ? "ជ្រើសរើសប្រធានបទ" : "Select a subject"}
              </option>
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
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {isKhmer ? "សារ *" : "Message *"}
            </label>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
            />
          </div>

          {status === "error" && (
            <p className="mb-4 text-sm text-red-600 text-center">
              {isKhmer
                ? "ការផ្ញើបានបរាជ័យ។ សូមព្យាយាមម្ដងទៀត។"
                : "Failed to send. Please try again."}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending"
              ? isKhmer ? "កំពុងផ្ញើ..." : "Sending..."
              : isKhmer ? "ផ្ញើសារ" : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
