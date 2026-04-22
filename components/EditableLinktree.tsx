"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
import {
  faLink,
  faGlobe,
  faPlus,
  faTrash,
  faPencil,
  faCheck,
  faXmark,
  faEye,
  faEyeSlash,
  faChevronUp,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

// ---------------------------------------------------------------------------
// Icon map
// ---------------------------------------------------------------------------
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
  website: faGlobe,
  link: faLink,
};

const PLATFORM_COLORS: Record<string, string> = {
  facebook:  "bg-[#1877F2] hover:bg-[#166fe5]",
  "x-twitter": "bg-[#000000] hover:bg-[#1a1a1a]",
  twitter:   "bg-[#000000] hover:bg-[#1a1a1a]",
  instagram: "bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90",
  linkedin:  "bg-[#0A66C2] hover:bg-[#095ba5]",
  youtube:   "bg-[#FF0000] hover:bg-[#e60000]",
  tiktok:    "bg-[#010101] hover:bg-[#1a1a1a]",
  telegram:  "bg-[#26A5E4] hover:bg-[#1d93cf]",
  whatsapp:  "bg-[#25D366] hover:bg-[#1eba58]",
  pinterest: "bg-[#E60023] hover:bg-[#cf001f]",
  snapchat:  "bg-[#FFFC00] hover:bg-[#e6e300] text-black",
  threads:   "bg-[#000000] hover:bg-[#1a1a1a]",
  discord:   "bg-[#5865F2] hover:bg-[#4752e3]",
  github:    "bg-[#181717] hover:bg-[#2a2a2a]",
  website:   "bg-[#0fa14c] hover:bg-[#028121]",
  link:      "bg-gray-600 hover:bg-gray-700",
};

// All available platforms that auth users can choose from
const ALL_PLATFORMS = [
  { value: "facebook",  label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "x-twitter", label: "X (Twitter)" },
  { value: "telegram",  label: "Telegram" },
  { value: "whatsapp",  label: "WhatsApp" },
  { value: "youtube",   label: "YouTube" },
  { value: "tiktok",   label: "TikTok" },
  { value: "linkedin",  label: "LinkedIn" },
  { value: "discord",   label: "Discord" },
  { value: "threads",   label: "Threads" },
  { value: "github",    label: "GitHub" },
  { value: "pinterest", label: "Pinterest" },
  { value: "snapchat",  label: "Snapchat" },
  { value: "website",   label: "Website" },
  { value: "link",      label: "Custom Link" },
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface LinktreeLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  enabled: boolean;
  order: number;
}

interface LinktreeConfig {
  id: string;
  title: string;
  subtitle: string;
  links: LinktreeLink[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function getIcon(platform: string): IconDefinition {
  return SOCIAL_ICON_MAP[platform] ?? faLink;
}

function getPlatformColor(platform: string): string {
  return PLATFORM_COLORS[platform] ?? PLATFORM_COLORS["link"];
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function EditableLinktree() {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [config, setConfig] = useState<LinktreeConfig | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<LinktreeConfig | null>(null);

  // New-link form state
  const [addPlatform, setAddPlatform] = useState("facebook");
  const [addLabel, setAddLabel] = useState("");
  const [addUrl, setAddUrl] = useState("");

  // -------------------------------------------------------------------------
  // Data fetch & auth
  // -------------------------------------------------------------------------
  useEffect(() => {
    fetchConfig();
    checkAuth();
  }, []);

  async function fetchConfig() {
    const res = await fetch("/api/linktree");
    if (res.ok) {
      const data: LinktreeConfig = await res.json();
      // Sort by order
      data.links = [...data.links].sort((a, b) => a.order - b.order);
      setConfig(data);
    }
  }

  async function checkAuth() {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  }

  // -------------------------------------------------------------------------
  // Edit helpers
  // -------------------------------------------------------------------------
  function startEditing() {
    if (!config) return;
    setEditForm(JSON.parse(JSON.stringify(config)));
    setAddPlatform("facebook");
    setAddLabel("");
    setAddUrl("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setEditForm(null);
    setIsEditing(false);
  }

  async function saveChanges() {
    if (!editForm) return;
    setIsSaving(true);
    try {
      // Re-assign order values based on current array position
      const links = editForm.links.map((l, i) => ({ ...l, order: i + 1 }));
      const res = await fetch("/api/linktree", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, links }),
      });
      if (res.ok) {
        const saved: LinktreeConfig = await res.json();
        saved.links = [...saved.links].sort((a, b) => a.order - b.order);
        setConfig(saved);
        setIsEditing(false);
        setEditForm(null);
      }
    } finally {
      setIsSaving(false);
    }
  }

  // -------------------------------------------------------------------------
  // Link manipulation (edit mode)
  // -------------------------------------------------------------------------
  function addLink() {
    if (!editForm || !addUrl.trim()) return;
    const defaultLabel =
      addLabel.trim() ||
      ALL_PLATFORMS.find((p) => p.value === addPlatform)?.label ||
      "Link";
    const newLink: LinktreeLink = {
      id: generateId(),
      platform: addPlatform,
      label: defaultLabel,
      url: addUrl.trim(),
      enabled: true,
      order: editForm.links.length + 1,
    };
    setEditForm({ ...editForm, links: [...editForm.links, newLink] });
    setAddLabel("");
    setAddUrl("");
    setAddPlatform("facebook");
  }

  function removeLink(id: string) {
    if (!editForm) return;
    setEditForm({ ...editForm, links: editForm.links.filter((l) => l.id !== id) });
  }

  function toggleEnabled(id: string) {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      links: editForm.links.map((l) =>
        l.id === id ? { ...l, enabled: !l.enabled } : l
      ),
    });
  }

  function updateLink(id: string, field: keyof LinktreeLink, value: string | boolean) {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      links: editForm.links.map((l) =>
        l.id === id ? { ...l, [field]: value } : l
      ),
    });
  }

  function moveLink(id: string, dir: "up" | "down") {
    if (!editForm) return;
    const links = [...editForm.links];
    const idx = links.findIndex((l) => l.id === id);
    if (dir === "up" && idx > 0) {
      [links[idx - 1], links[idx]] = [links[idx], links[idx - 1]];
    } else if (dir === "down" && idx < links.length - 1) {
      [links[idx], links[idx + 1]] = [links[idx + 1], links[idx]];
    }
    setEditForm({ ...editForm, links });
  }

  // -------------------------------------------------------------------------
  // Render – loading
  // -------------------------------------------------------------------------
  if (!config) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-pulse text-gray-400 text-sm">Loading…</div>
      </div>
    );
  }

  const displayLinks = isEditing && editForm
    ? editForm.links
    : config.links.filter((l) => l.enabled);

  // -------------------------------------------------------------------------
  // Render – public view
  // -------------------------------------------------------------------------
  if (!isEditing) {
    return (
      <div className="min-h-screen flex flex-col items-center py-16 px-4" style={{ background: "linear-gradient(160deg, #0f1117 0%, #1a1f2e 60%, #111614 100%)" }}>
        {/* Header */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-24 h-24 relative">
            <Image
              src="/logo.png"
              alt="CCYMCR Logo"
              fill
              className="object-contain drop-shadow-md"
              priority
            />
          </div>
          {/* <h1 className="text-2xl font-bold text-white mt-4">{config.title}</h1> */}
          <p className="mt-1 text-gray-400 text-sm">{config.subtitle}</p>
        </div>

        {/* Links */}
        <div className="w-full max-w-sm flex flex-col gap-3">
          {/* Fixed home link */}
          <a
            href="/"
            className="flex items-center gap-3 px-5 py-3 rounded-xl text-white font-medium shadow-md transition-all duration-150 hover:scale-[1.02] hover:shadow-lg bg-[#0fa14c] hover:bg-[#028121]"
          >
            <FontAwesomeIcon icon={faGlobe} className="w-5 h-5 flex-shrink-0" />
            <span className="flex-1 text-center">Visit our Website</span>
          </a>

          {displayLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-5 py-3 rounded-xl text-white font-medium shadow-md transition-all duration-150 hover:scale-[1.02] hover:shadow-lg ${getPlatformColor(link.platform)}`}
            >
              <FontAwesomeIcon icon={getIcon(link.platform)} className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1 text-center">{link.label}</span>
            </a>
          ))}

          {displayLinks.length === 0 && (
            <p className="text-center text-gray-500 text-sm py-8">
              No links configured yet.
            </p>
          )}
        </div>

        {/* Auth edit button */}
        {isAuthenticated && (
          <button
            onClick={startEditing}
            className="mt-12 flex items-center gap-2 px-4 py-2 text-sm text-white/80 border border-white/30 rounded-lg hover:bg-white/10 hover:text-white transition-all"
          >
            <FontAwesomeIcon icon={faPencil} className="w-3 h-3" />
            Edit Linktree
          </button>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // Render – edit view (auth only)
  // -------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Edit header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900">Edit Linktree</h1>
          <div className="flex gap-2">
            <button
              onClick={cancelEditing}
              className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
              Cancel
            </button>
            <button
              onClick={saveChanges}
              disabled={isSaving}
              className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-[#0d8a40] disabled:opacity-50 transition-colors"
            >
              <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5" />
              {isSaving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>

        {/* Page info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Page Info</h2>
          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Title</span>
              <input
                type="text"
                value={editForm!.title}
                onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Subtitle</span>
              <input
                type="text"
                value={editForm!.subtitle}
                onChange={(e) => setEditForm({ ...editForm!, subtitle: e.target.value })}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
          </div>
        </div>

        {/* Current links list */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            Social Links
            <span className="ml-2 text-xs font-normal text-gray-400">
              ({editForm!.links.length} total)
            </span>
          </h2>

          {editForm!.links.length === 0 && (
            <p className="text-sm text-gray-400 py-4 text-center">
              No links yet. Add one below.
            </p>
          )}

          <div className="flex flex-col gap-3">
            {editForm!.links.map((link, idx) => (
              <div
                key={link.id}
                className={`rounded-lg border p-4 transition-all ${
                  link.enabled
                    ? "border-gray-200 bg-gray-50"
                    : "border-dashed border-gray-200 bg-white opacity-60"
                }`}
              >
                {/* Top row: icon + label + controls */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0 ${getPlatformColor(link.platform)}`}
                  >
                    <FontAwesomeIcon icon={getIcon(link.platform)} className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Editable label */}
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => updateLink(link.id, "label", e.target.value)}
                      className="w-full text-sm font-medium text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary focus:outline-none transition-colors"
                    />
                    {/* Editable URL */}
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateLink(link.id, "url", e.target.value)}
                      placeholder="https://"
                      className="w-full text-xs text-gray-500 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary focus:outline-none transition-colors mt-0.5"
                    />
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {/* Move up */}
                    <button
                      onClick={() => moveLink(link.id, "up")}
                      disabled={idx === 0}
                      className="p-1.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-200 disabled:opacity-30 transition-colors"
                      title="Move up"
                    >
                      <FontAwesomeIcon icon={faChevronUp} className="w-3 h-3" />
                    </button>
                    {/* Move down */}
                    <button
                      onClick={() => moveLink(link.id, "down")}
                      disabled={idx === editForm!.links.length - 1}
                      className="p-1.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-200 disabled:opacity-30 transition-colors"
                      title="Move down"
                    >
                      <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
                    </button>
                    {/* Toggle visibility */}
                    <button
                      onClick={() => toggleEnabled(link.id)}
                      className={`p-1.5 rounded transition-colors ${
                        link.enabled
                          ? "text-primary hover:bg-green-100"
                          : "text-gray-400 hover:bg-gray-200"
                      }`}
                      title={link.enabled ? "Hide from public" : "Show to public"}
                    >
                      <FontAwesomeIcon
                        icon={link.enabled ? faEye : faEyeSlash}
                        className="w-3.5 h-3.5"
                      />
                    </button>
                    {/* Delete */}
                    <button
                      onClick={() => removeLink(link.id)}
                      className="p-1.5 rounded text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove"
                    >
                      <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Platform badge */}
                <div className="mt-2 ml-11">
                  <select
                    value={link.platform}
                    onChange={(e) => {
                      const platform = e.target.value;
                      const defaultLabel =
                        ALL_PLATFORMS.find((p) => p.value === platform)?.label ?? "Link";
                      updateLink(link.id, "platform", platform);
                      if (
                        !link.label ||
                        ALL_PLATFORMS.some((p) => p.label === link.label)
                      ) {
                        updateLink(link.id, "label", defaultLabel);
                      }
                    }}
                    className="text-xs text-gray-500 border border-gray-200 rounded px-2 py-0.5 bg-white focus:outline-none focus:ring-1 focus:ring-primary/40"
                  >
                    {ALL_PLATFORMS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add new link */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Add New Link</h2>

          {/* Platform grid picker */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-4">
            {ALL_PLATFORMS.map((p) => (
              <button
                key={p.value}
                onClick={() => {
                  setAddPlatform(p.value);
                  if (!addLabel || ALL_PLATFORMS.some((pl) => pl.label === addLabel)) {
                    setAddLabel(p.label);
                  }
                }}
                title={p.label}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all ${
                  addPlatform === p.value
                    ? "border-primary bg-primary/5"
                    : "border-transparent hover:border-gray-200"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-white ${getPlatformColor(p.value)}`}
                >
                  <FontAwesomeIcon icon={getIcon(p.value)} className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-gray-500 leading-tight text-center">
                  {p.label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Label (e.g. Follow us on Facebook)"
              value={addLabel}
              onChange={(e) => setAddLabel(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <input
              type="url"
              placeholder="URL (https://…)"
              value={addUrl}
              onChange={(e) => setAddUrl(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              onClick={addLink}
              disabled={!addUrl.trim()}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-[#0d8a40] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
              Add Link
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            Public Preview
            <span className="ml-2 text-xs font-normal text-gray-400">
              (only enabled links are shown)
            </span>
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 relative mb-3">
              <Image
                src="/logo.png"
                alt="CCYMCR Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="font-bold text-gray-800 text-lg">{editForm!.title}</p>
            <p className="text-gray-500 text-sm mb-5">{editForm!.subtitle}</p>
            <div className="w-full max-w-xs flex flex-col gap-2">
              {editForm!.links
                .filter((l) => l.enabled)
                .map((link) => (
                  <div
                    key={link.id}
                    className={`flex items-center gap-3 px-5 py-2.5 rounded-xl text-white font-medium text-sm ${getPlatformColor(link.platform)}`}
                  >
                    <FontAwesomeIcon icon={getIcon(link.platform)} className="w-4 h-4" />
                    <span className="flex-1 text-center">{link.label}</span>
                  </div>
                ))}
              {editForm!.links.filter((l) => l.enabled).length === 0 && (
                <p className="text-center text-gray-400 text-xs py-4">
                  No enabled links to preview.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
