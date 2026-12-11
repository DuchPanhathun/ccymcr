"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { isLocalFileLink, LOCAL_FILE_LINK_MESSAGE } from "@/lib/articleLink";

interface DocumentLinkInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Lets the parent block saving until the upload has finished. */
  onUploadingChange: (uploading: boolean) => void;
  /** Folder inside the `public-images` storage bucket. */
  folder: string;
}

/** A link field that accepts a pasted URL or an uploaded file. */
export default function DocumentLinkInput({
  value,
  onChange,
  onUploadingChange,
  folder,
}: DocumentLinkInputProps) {
  const [isUploading, setIsUploading] = useState(false);
  const isLocal = isLocalFileLink(value);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    setIsUploading(true);
    onUploadingChange(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      const { error } = await supabase.storage.from("public-images").upload(filePath, file);
      if (error) throw error;

      const { data } = supabase.storage.from("public-images").getPublicUrl(filePath);
      onChange(data.publicUrl);
    } catch (error) {
      console.error("Error uploading file:", error);
      alert(`Failed to upload file${error instanceof Error ? `: ${error.message}` : ""}`);
    } finally {
      setIsUploading(false);
      onUploadingChange(false);
      input.value = "";
    }
  };

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-0 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-gray-900"
          placeholder="Paste URL or upload a file →"
          aria-invalid={isLocal}
        />
        <label
          className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
            isUploading
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-primary text-white hover:bg-[#0d8a40] cursor-pointer"
          }`}
        >
          {isUploading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Uploading…
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload File
            </>
          )}
          <input
            type="file"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.gif,.webp"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>
      {isLocal ? (
        <p role="alert" className="text-xs text-red-600 mt-1">
          {LOCAL_FILE_LINK_MESSAGE}
        </p>
      ) : value.includes("supabase") ? (
        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          File uploaded successfully
        </p>
      ) : null}
    </div>
  );
}
