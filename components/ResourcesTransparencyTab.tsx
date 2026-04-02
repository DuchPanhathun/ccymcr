"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import {
  DEFAULT_TRANSPARENCY_PAGE,
  metricAccentClasses,
  type AnnualReportRow,
  type FinancialDocumentRow,
  type TransparencyMetricAccent,
  type TransparencyPageContent,
  type TransparencySectionLabels,
} from "@/lib/resourcesTransparency";

function pickSection(
  sec: TransparencySectionLabels,
  isKhmer: boolean
): { eyebrow?: string; title: string; subtitle?: string } {
  return {
    eyebrow: isKhmer && sec.eyebrow_km?.trim() ? sec.eyebrow_km : sec.eyebrow,
    title: isKhmer && sec.title_km?.trim() ? sec.title_km : sec.title,
    subtitle: isKhmer && sec.subtitle_km?.trim() ? sec.subtitle_km : sec.subtitle,
  };
}

function parseHighlights(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string") {
    try {
      const p = JSON.parse(raw);
      return Array.isArray(p) ? p.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function deepClone<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T;
}

type ReportDraft = AnnualReportRow & { _isNew?: boolean };
type DocDraft = FinancialDocumentRow & { _isNew?: boolean };

const ACCENTS: TransparencyMetricAccent[] = [
  "primary",
  "secondary-blue",
  "secondary-green",
  "secondary-orange",
];

interface ResourcesTransparencyTabProps {
  transparencyPage: TransparencyPageContent | null;
  transparencyPageId: string | null;
  annualReports: AnnualReportRow[];
  financialDocuments: FinancialDocumentRow[];
  loading: boolean;
  isKhmer: boolean;
  isAuthenticated: boolean;
  onRefresh: () => Promise<void>;
  /** True when Supabase is missing transparency tables (migrations not applied). */
  migrationNeeded?: boolean;
}

function alertApiError(err: { error?: string; migrationHint?: string }, fallback: string) {
  const msg = [err.error, err.migrationHint].filter(Boolean).join("\n\n");
  alert(msg || fallback);
}

export default function ResourcesTransparencyTab({
  transparencyPage,
  transparencyPageId,
  annualReports,
  financialDocuments,
  loading,
  isKhmer,
  isAuthenticated,
  onRefresh,
  migrationNeeded = false,
}: ResourcesTransparencyTabProps) {
  const page = transparencyPage ?? DEFAULT_TRANSPARENCY_PAGE;
  const annualSec = pickSection(page.annual_section, isKhmer);
  const finDocsSec = pickSection(page.financial_docs_section, isKhmer);
  const overviewSec = pickSection(page.overview_section, isKhmer);
  const certSec = {
    eyebrow:
      isKhmer && page.certifications_section.eyebrow_km?.trim()
        ? page.certifications_section.eyebrow_km
        : page.certifications_section.eyebrow,
    title:
      isKhmer && page.certifications_section.title_km?.trim()
        ? page.certifications_section.title_km
        : page.certifications_section.title,
  };
  const paper = page.paper_copy;
  const paperTitle = isKhmer && paper.title_km?.trim() ? paper.title_km : paper.title;
  const paperBody = isKhmer && paper.body_km?.trim() ? paper.body_km : paper.body;
  const paperCta = isKhmer && paper.cta_label_km?.trim() ? paper.cta_label_km : paper.cta_label;

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [pageDraft, setPageDraft] = useState<TransparencyPageContent>(DEFAULT_TRANSPARENCY_PAGE);
  const [reportsDraft, setReportsDraft] = useState<ReportDraft[]>([]);
  const [docsDraft, setDocsDraft] = useState<DocDraft[]>([]);
  const [deletedReportIds, setDeletedReportIds] = useState<string[]>([]);
  const [deletedDocIds, setDeletedDocIds] = useState<string[]>([]);

  const startEdit = () => {
    setPageDraft(deepClone(transparencyPage ?? DEFAULT_TRANSPARENCY_PAGE));
    setReportsDraft(annualReports.map((r) => ({ ...r, _isNew: false })));
    setDocsDraft(financialDocuments.map((d) => ({ ...d, _isNew: false })));
    setDeletedReportIds([]);
    setDeletedDocIds([]);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  const saveAll = async () => {
    setIsSaving(true);
    try {
      let pageId = transparencyPageId;
      if (pageId) {
        const pr = await fetch("/api/resources-transparency", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: pageId, content: pageDraft }),
        });
        if (!pr.ok) {
          const err = await pr.json().catch(() => ({}));
          alertApiError(err, "Failed to save page content");
          return;
        }
      } else {
        const pr = await fetch("/api/resources-transparency", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: pageDraft }),
        });
        if (!pr.ok) {
          const err = await pr.json().catch(() => ({}));
          alertApiError(err, "Failed to create page content");
          return;
        }
        const created = await pr.json();
        pageId = created.id;
      }

      for (const id of deletedReportIds) {
        const dr = await fetch(`/api/annual-reports?id=${encodeURIComponent(id)}`, { method: "DELETE" });
        if (!dr.ok) {
          const err = await dr.json().catch(() => ({}));
          alert(err.error || "Failed to delete a report");
          return;
        }
      }
      for (const id of deletedDocIds) {
        const dr = await fetch(`/api/financial-documents?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
        });
        if (!dr.ok) {
          const err = await dr.json().catch(() => ({}));
          alert(err.error || "Failed to delete a document");
          return;
        }
      }

      for (const r of reportsDraft) {
        const { _isNew, ...rest } = r;
        if (_isNew) {
          const { id: _id, ...insertBody } = rest;
          const res = await fetch("/api/annual-reports", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(insertBody),
          });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Failed to add annual report");
            return;
          }
        } else {
          const res = await fetch("/api/annual-reports", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rest),
          });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Failed to update annual report");
            return;
          }
        }
      }

      for (const d of docsDraft) {
        const { _isNew, ...rest } = d;
        if (_isNew) {
          const { id: _id, ...insertBody } = rest;
          const res = await fetch("/api/financial-documents", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(insertBody),
          });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Failed to add financial document");
            return;
          }
        } else {
          const res = await fetch("/api/financial-documents", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rest),
          });
          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Failed to update financial document");
            return;
          }
        }
      }

      await onRefresh();
      setIsEditing(false);
    } catch (e) {
      console.error(e);
      alert("Save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const displayReports = isEditing ? reportsDraft : annualReports;
  const displayDocs = isEditing ? docsDraft : financialDocuments;

  const inputClass =
    "w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm text-gray-900";

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 text-center text-gray-500">Loading…</div>
      </section>
    );
  }

  return (
    <div className="relative group">
      {migrationNeeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-950 px-4 py-3 text-sm">
          <p className="max-w-4xl mx-auto text-center leading-relaxed">
            <strong className="font-semibold">Titles and section text</strong> are saved to the{" "}
            <code className="bg-amber-100/80 px-1.5 py-0.5 rounded text-xs">resources_transparency_page</code>{" "}
            table. Apply{" "}
            <code className="bg-amber-100/80 px-1.5 py-0.5 rounded text-xs">
              supabase/migrations/077_ensure_resources_transparency_page.sql
            </code>{" "}
            in the Supabase SQL editor (or run{" "}
            <code className="bg-amber-100/80 px-1.5 py-0.5 rounded text-xs">
              076_resources_transparency.sql
            </code>{" "}
            for annual reports and documents too), then reload. Edits cannot persist until the table exists.
          </p>
        </div>
      )}
      {isAuthenticated && (
        <div className="sticky top-[73px] z-30 flex justify-end gap-2 px-4 py-2 bg-white/95 border-b border-gray-100">
          {!isEditing ? (
            <button
              type="button"
              onClick={startEdit}
              className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all"
              title={isKhmer ? "កែផ្នែកភាពរសារ" : "Edit transparency"}
              aria-label={isKhmer ? "កែផ្នែកភាពរសារ" : "Edit transparency"}
            >
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={cancelEdit}
                disabled={isSaving}
                className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveAll}
                disabled={isSaving}
                className="px-4 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] disabled:opacity-50"
              >
                {isSaving ? "Saving…" : "Save all"}
              </button>
            </>
          )}
        </div>
      )}

      <section id="annual-reports" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          {!isEditing ? (
            <SectionHeading
              align="middle"
              eyebrow={annualSec.eyebrow}
              title={annualSec.title}
              subtitle={annualSec.subtitle}
            />
          ) : (
            <div className="mb-12 max-w-3xl mx-auto space-y-3 p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <h3 className="font-bold text-gray-900">Annual reports section headings</h3>
              <p className="text-xs text-gray-600">English</p>
              <input
                className={inputClass}
                placeholder="Eyebrow (English)"
                value={pageDraft.annual_section.eyebrow ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: { ...pageDraft.annual_section, eyebrow: e.target.value },
                  })
                }
              />
              <input
                className={inputClass}
                placeholder="Title (English)"
                value={pageDraft.annual_section.title}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: { ...pageDraft.annual_section, title: e.target.value },
                  })
                }
              />
              <textarea
                className={inputClass}
                placeholder="Subtitle (English)"
                value={pageDraft.annual_section.subtitle ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: { ...pageDraft.annual_section, subtitle: e.target.value },
                  })
                }
              />
              <p className="text-xs text-gray-600 pt-2">Khmer (ខ្មែរ)</p>
              <input
                className={inputClass}
                placeholder="Eyebrow (Khmer)"
                value={pageDraft.annual_section.eyebrow_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: {
                      ...pageDraft.annual_section,
                      eyebrow_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
              <input
                className={inputClass}
                placeholder="Title (Khmer)"
                value={pageDraft.annual_section.title_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: {
                      ...pageDraft.annual_section,
                      title_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
              <textarea
                className={`${inputClass} min-h-[72px]`}
                placeholder="Subtitle (Khmer)"
                value={pageDraft.annual_section.subtitle_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    annual_section: {
                      ...pageDraft.annual_section,
                      subtitle_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
            </div>
          )}

          {isEditing && (
            <div className="mb-8 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const y = new Date().getFullYear();
                  setReportsDraft((prev) => [
                    ...prev,
                    {
                      id: crypto.randomUUID(),
                      year: y,
                      title: `${y} Annual Report`,
                      description: "",
                      highlights: [],
                      pdf_url: null,
                      pdf_size: null,
                      online_url: null,
                      display_order: prev.length,
                      _isNew: true,
                    },
                  ]);
                }}
                className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
              >
                + Add annual report
              </button>
            </div>
          )}

          <div className="space-y-8">
            {displayReports.length === 0 ? (
              <p className="text-center text-gray-500">No annual reports yet.</p>
            ) : (
              displayReports.map((report) => {
                const title =
                  !isEditing && isKhmer && report.title_km?.trim()
                    ? report.title_km
                    : report.title;
                const description =
                  !isEditing && isKhmer && report.description_km?.trim()
                    ? report.description_km
                    : report.description;
                const highlightsEn = parseHighlights(report.highlights);
                const highlightsKm = parseHighlights(report.highlights_km);
                const highlights =
                  !isEditing && isKhmer && highlightsKm.length > 0 ? highlightsKm : highlightsEn;

                if (isEditing) {
                  const rd = report as ReportDraft;
                  const idx = reportsDraft.findIndex((x) => x.id === rd.id);
                  const update = (patch: Partial<ReportDraft>) => {
                    setReportsDraft((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, ...patch } : x))
                    );
                  };
                  return (
                    <div
                      key={rd.id}
                      className="bg-amber-50/80 rounded-xl border-2 border-amber-200 p-6 space-y-4"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-amber-900">Edit report</span>
                        <button
                          type="button"
                          className="text-sm text-red-600 font-semibold hover:underline"
                          onClick={() => {
                            if (rd._isNew) {
                              setReportsDraft((p) => p.filter((x) => x.id !== rd.id));
                            } else if (confirm("Delete this annual report from the database?")) {
                              setDeletedReportIds((d) => [...d, rd.id]);
                              setReportsDraft((p) => p.filter((x) => x.id !== rd.id));
                            }
                          }}
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">Year</label>
                          <input
                            type="number"
                            className={inputClass}
                            value={rd.year}
                            onChange={(e) => update({ year: Number(e.target.value) || 0 })}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">PDF size label</label>
                          <input
                            className={inputClass}
                            value={rd.pdf_size ?? ""}
                            onChange={(e) => update({ pdf_size: e.target.value || null })}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Title (EN)</label>
                        <input
                          className={inputClass}
                          value={rd.title}
                          onChange={(e) => update({ title: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Title (KM)</label>
                        <input
                          className={inputClass}
                          value={rd.title_km ?? ""}
                          onChange={(e) => update({ title_km: e.target.value || null })}
                          lang="km"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Description (EN)</label>
                        <textarea
                          className={`${inputClass} min-h-[80px]`}
                          value={rd.description}
                          onChange={(e) => update({ description: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Description (KM)</label>
                        <textarea
                          className={`${inputClass} min-h-[80px]`}
                          value={rd.description_km ?? ""}
                          onChange={(e) => update({ description_km: e.target.value || null })}
                          lang="km"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">
                          Highlights (EN, one per line)
                        </label>
                        <textarea
                          className={`${inputClass} min-h-[100px] font-mono text-xs`}
                          value={parseHighlights(rd.highlights).join("\n")}
                          onChange={(e) =>
                            update({
                              highlights: e.target.value
                                .split("\n")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">
                          Highlights (KM, one per line)
                        </label>
                        <textarea
                          className={`${inputClass} min-h-[100px] font-mono text-xs`}
                          value={parseHighlights(rd.highlights_km).join("\n")}
                          onChange={(e) =>
                            update({
                              highlights_km: e.target.value
                                .split("\n")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          lang="km"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">PDF URL</label>
                          <input
                            className={inputClass}
                            value={rd.pdf_url ?? ""}
                            onChange={(e) => update({ pdf_url: e.target.value || null })}
                            placeholder="https://..."
                          />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">View online URL</label>
                          <input
                            className={inputClass}
                            value={rd.online_url ?? ""}
                            onChange={(e) => update({ online_url: e.target.value || null })}
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={report.id}
                    className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="grid md:grid-cols-3 gap-8 p-8">
                      <div className="md:col-span-2">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl font-bold text-primary">{report.year}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
                            <p className="text-gray-600 leading-relaxed">{description}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                          {highlights.map((highlight, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                              <p className="text-sm text-gray-600 leading-relaxed">{highlight}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col justify-center gap-4">
                        {report.pdf_url ? (
                          <a
                            href={report.pdf_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            Download PDF
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="w-full px-6 py-3 bg-gray-300 text-gray-600 font-semibold rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            PDF coming soon
                          </button>
                        )}
                        {report.pdf_size ? (
                          <p className="text-center text-sm text-gray-500">{report.pdf_size}</p>
                        ) : null}
                        {report.online_url ? (
                          <a
                            href={report.online_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary-blue font-medium text-sm hover:underline text-center"
                          >
                            View Online →
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="text-gray-400 font-medium text-sm cursor-default"
                            disabled
                          >
                            View online — soon
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          {!isEditing ? (
            <SectionHeading
              align="middle"
              eyebrow={finDocsSec.eyebrow}
              title={finDocsSec.title}
              subtitle={finDocsSec.subtitle}
            />
          ) : (
            <div className="mb-12 max-w-3xl mx-auto space-y-3 p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <h3 className="font-bold text-gray-900">Financial documents section headings</h3>
              <p className="text-xs text-gray-600">English</p>
              <input
                className={inputClass}
                placeholder="Eyebrow (English)"
                value={pageDraft.financial_docs_section.eyebrow ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      eyebrow: e.target.value,
                    },
                  })
                }
              />
              <input
                className={inputClass}
                placeholder="Title (English)"
                value={pageDraft.financial_docs_section.title}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      title: e.target.value,
                    },
                  })
                }
              />
              <textarea
                className={inputClass}
                placeholder="Subtitle (English)"
                value={pageDraft.financial_docs_section.subtitle ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      subtitle: e.target.value,
                    },
                  })
                }
              />
              <p className="text-xs text-gray-600 pt-2">Khmer (ខ្មែរ)</p>
              <input
                className={inputClass}
                placeholder="Eyebrow (Khmer)"
                value={pageDraft.financial_docs_section.eyebrow_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      eyebrow_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
              <input
                className={inputClass}
                placeholder="Title (Khmer)"
                value={pageDraft.financial_docs_section.title_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      title_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
              <textarea
                className={`${inputClass} min-h-[72px]`}
                placeholder="Subtitle (Khmer)"
                value={pageDraft.financial_docs_section.subtitle_km ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    financial_docs_section: {
                      ...pageDraft.financial_docs_section,
                      subtitle_km: e.target.value || null,
                    },
                  })
                }
                lang="km"
              />
            </div>
          )}

          {isEditing && (
            <div className="mb-8 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setDocsDraft((prev) => [
                    ...prev,
                    {
                      id: crypto.randomUUID(),
                      title: "",
                      description: "",
                      date_label: "",
                      doc_type: "Financial",
                      file_url: null,
                      display_order: prev.length,
                      _isNew: true,
                    },
                  ])
                }
                className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
              >
                + Add financial document
              </button>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {displayDocs.length === 0 ? (
              <p className="text-gray-500 md:col-span-2 text-center">No financial documents listed yet.</p>
            ) : (
              displayDocs.map((doc) => {
                const t =
                  !isEditing && isKhmer && doc.title_km?.trim() ? doc.title_km : doc.title;
                const d =
                  !isEditing && isKhmer && doc.description_km?.trim()
                    ? doc.description_km
                    : doc.description;

                if (isEditing) {
                  const dd = doc as DocDraft;
                  const idx = docsDraft.findIndex((x) => x.id === dd.id);
                  const update = (patch: Partial<DocDraft>) => {
                    setDocsDraft((prev) => prev.map((x, i) => (i === idx ? { ...x, ...patch } : x)));
                  };
                  return (
                    <div
                      key={dd.id}
                      className="bg-amber-50/80 rounded-xl border-2 border-amber-200 p-6 space-y-3"
                    >
                      <div className="flex justify-between">
                        <span className="text-sm font-semibold text-amber-900">Financial document</span>
                        <button
                          type="button"
                          className="text-sm text-red-600 font-semibold"
                          onClick={() => {
                            if (dd._isNew) {
                              setDocsDraft((p) => p.filter((x) => x.id !== dd.id));
                            } else if (confirm("Delete this document?")) {
                              setDeletedDocIds((d) => [...d, dd.id]);
                              setDocsDraft((p) => p.filter((x) => x.id !== dd.id));
                            }
                          }}
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        className={inputClass}
                        placeholder="Type tag (e.g. Financial)"
                        value={dd.doc_type}
                        onChange={(e) => update({ doc_type: e.target.value })}
                      />
                      <input
                        className={inputClass}
                        placeholder="Date label"
                        value={dd.date_label}
                        onChange={(e) => update({ date_label: e.target.value })}
                      />
                      <input
                        className={inputClass}
                        placeholder="Title (EN)"
                        value={dd.title}
                        onChange={(e) => update({ title: e.target.value })}
                      />
                      <input
                        className={inputClass}
                        placeholder="Title (KM)"
                        value={dd.title_km ?? ""}
                        onChange={(e) => update({ title_km: e.target.value || null })}
                        lang="km"
                      />
                      <textarea
                        className={`${inputClass} min-h-[72px]`}
                        placeholder="Description (EN)"
                        value={dd.description}
                        onChange={(e) => update({ description: e.target.value })}
                      />
                      <textarea
                        className={`${inputClass} min-h-[72px]`}
                        placeholder="Description (KM)"
                        value={dd.description_km ?? ""}
                        onChange={(e) => update({ description_km: e.target.value || null })}
                        lang="km"
                      />
                      <input
                        className={inputClass}
                        placeholder="File URL"
                        value={dd.file_url ?? ""}
                        onChange={(e) => update({ file_url: e.target.value || null })}
                      />
                    </div>
                  );
                }

                return (
                  <div key={doc.id} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                            {doc.doc_type}
                          </span>
                          <span className="text-sm text-gray-500">{doc.date_label}</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{t}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{d}</p>
                      </div>
                    </div>
                    {doc.file_url ? (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full mt-4 px-6 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        Download
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full mt-4 px-6 py-3 bg-gray-200 text-gray-500 font-semibold rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        Download
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          {!isEditing ? (
            <SectionHeading align="middle" eyebrow={overviewSec.eyebrow} title={overviewSec.title} />
          ) : (
            <div className="mb-10 max-w-3xl mx-auto p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 space-y-2">
              <h3 className="font-bold text-gray-900">Financial overview section</h3>
              <input
                className={inputClass}
                placeholder="Eyebrow"
                value={pageDraft.overview_section.eyebrow ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    overview_section: { ...pageDraft.overview_section, eyebrow: e.target.value },
                  })
                }
              />
              <input
                className={inputClass}
                placeholder="Title (e.g. Financial Overview 2025)"
                value={pageDraft.overview_section.title}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    overview_section: { ...pageDraft.overview_section, title: e.target.value },
                  })
                }
              />
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {(isEditing ? pageDraft : page).financial_metrics.map((m, i) => {
              const { card, value } = metricAccentClasses(m.accent);
              if (isEditing) {
                return (
                  <div key={i} className="border-2 border-dashed border-gray-300 rounded-xl p-4 space-y-2 bg-gray-50">
                    <input
                      className={inputClass}
                      value={m.value}
                      onChange={(e) => {
                        const next = [...pageDraft.financial_metrics];
                        next[i] = { ...next[i], value: e.target.value };
                        setPageDraft({ ...pageDraft, financial_metrics: next });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={m.label}
                      onChange={(e) => {
                        const next = [...pageDraft.financial_metrics];
                        next[i] = { ...next[i], label: e.target.value };
                        setPageDraft({ ...pageDraft, financial_metrics: next });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={m.sublabel}
                      onChange={(e) => {
                        const next = [...pageDraft.financial_metrics];
                        next[i] = { ...next[i], sublabel: e.target.value };
                        setPageDraft({ ...pageDraft, financial_metrics: next });
                      }}
                    />
                    <select
                      className={inputClass}
                      value={m.accent}
                      onChange={(e) => {
                        const next = [...pageDraft.financial_metrics];
                        next[i] = { ...next[i], accent: e.target.value as TransparencyMetricAccent };
                        setPageDraft({ ...pageDraft, financial_metrics: next });
                      }}
                    >
                      {ACCENTS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }
              return (
                <div
                  key={i}
                  className={`bg-gradient-to-br border ${card} rounded-xl p-8 text-center`}
                >
                  <div className={`text-4xl font-extrabold ${value} mb-2`}>{m.value}</div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">{m.label}</div>
                  <p className="text-sm text-gray-600">{m.sublabel}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            {!isEditing ? (
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                {page.revenue_heading}
              </h3>
            ) : (
              <div className="mb-6">
                <label className="text-xs text-gray-600">Revenue section heading</label>
                <input
                  className={inputClass}
                  value={pageDraft.revenue_heading}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, revenue_heading: e.target.value })
                  }
                />
              </div>
            )}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(isEditing ? pageDraft : page).revenue_sources.map((item, index) =>
                isEditing ? (
                  <div key={index} className="space-y-2 border border-gray-200 rounded-lg p-3">
                    <input
                      className={inputClass}
                      value={item.percentage}
                      onChange={(e) => {
                        const next = [...pageDraft.revenue_sources];
                        next[index] = { ...next[index], percentage: e.target.value };
                        setPageDraft({ ...pageDraft, revenue_sources: next });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={item.source}
                      onChange={(e) => {
                        const next = [...pageDraft.revenue_sources];
                        next[index] = { ...next[index], source: e.target.value };
                        setPageDraft({ ...pageDraft, revenue_sources: next });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={item.amount}
                      onChange={(e) => {
                        const next = [...pageDraft.revenue_sources];
                        next[index] = { ...next[index], amount: e.target.value };
                        setPageDraft({ ...pageDraft, revenue_sources: next });
                      }}
                    />
                  </div>
                ) : (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{item.percentage}</div>
                    <div className="font-semibold text-gray-900 mb-1">{item.source}</div>
                    <div className="text-sm text-gray-600">{item.amount}</div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-8">
            {!isEditing ? (
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                {page.program_heading}
              </h3>
            ) : (
              <div className="mb-6">
                <label className="text-xs text-gray-600">Program allocation heading</label>
                <input
                  className={inputClass}
                  value={pageDraft.program_heading}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, program_heading: e.target.value })
                  }
                />
              </div>
            )}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {(isEditing ? pageDraft : page).program_allocation.map((item, index) =>
                isEditing ? (
                  <div key={index} className="space-y-2">
                    <input
                      className={inputClass}
                      value={item.percentage}
                      onChange={(e) => {
                        const next = [...pageDraft.program_allocation];
                        next[index] = { ...next[index], percentage: e.target.value };
                        setPageDraft({ ...pageDraft, program_allocation: next });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={item.program}
                      onChange={(e) => {
                        const next = [...pageDraft.program_allocation];
                        next[index] = { ...next[index], program: e.target.value };
                        setPageDraft({ ...pageDraft, program_allocation: next });
                      }}
                    />
                  </div>
                ) : (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary mb-2">{item.percentage}</div>
                    <div className="text-sm text-gray-700">{item.program}</div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          {!isEditing ? (
            <SectionHeading align="middle" eyebrow={certSec.eyebrow} title={certSec.title} />
          ) : (
            <div className="mb-10 max-w-3xl mx-auto p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 space-y-2">
              <h3 className="font-bold text-gray-900">Certifications section headings</h3>
              <input
                className={inputClass}
                value={pageDraft.certifications_section.eyebrow ?? ""}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    certifications_section: {
                      ...pageDraft.certifications_section,
                      eyebrow: e.target.value,
                    },
                  })
                }
              />
              <input
                className={inputClass}
                value={pageDraft.certifications_section.title}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    certifications_section: {
                      ...pageDraft.certifications_section,
                      title: e.target.value,
                    },
                  })
                }
              />
            </div>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(isEditing ? pageDraft : page).certifications.map((cert, index) =>
              isEditing ? (
                <div key={index} className="bg-white rounded-xl p-4 border-2 border-dashed border-gray-300 space-y-2">
                  <input
                    className={inputClass}
                    value={cert.organization}
                    onChange={(e) => {
                      const next = [...pageDraft.certifications];
                      next[index] = { ...next[index], organization: e.target.value };
                      setPageDraft({ ...pageDraft, certifications: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    value={cert.rating}
                    onChange={(e) => {
                      const next = [...pageDraft.certifications];
                      next[index] = { ...next[index], rating: e.target.value };
                      setPageDraft({ ...pageDraft, certifications: next });
                    }}
                  />
                  <textarea
                    className={`${inputClass} min-h-[64px]`}
                    value={cert.description}
                    onChange={(e) => {
                      const next = [...pageDraft.certifications];
                      next[index] = { ...next[index], description: e.target.value };
                      setPageDraft({ ...pageDraft, certifications: next });
                    }}
                  />
                </div>
              ) : (
                <div key={index} className="bg-white rounded-xl p-8 shadow-md text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{cert.organization}</h3>
                  <p className="text-primary font-semibold mb-2">{cert.rating}</p>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          {!isEditing ? (
            <>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">{paperTitle}</h2>
              <p className="text-lg text-gray-600 mb-8">{paperBody}</p>
              <Link
                href={paper.cta_href}
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {paperCta}
              </Link>
            </>
          ) : (
            <div className="text-left space-y-4 max-w-xl mx-auto">
              <label className="text-xs text-gray-600">Title</label>
              <input
                className={inputClass}
                value={pageDraft.paper_copy.title}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    paper_copy: { ...pageDraft.paper_copy, title: e.target.value },
                  })
                }
              />
              <label className="text-xs text-gray-600">Body</label>
              <textarea
                className={`${inputClass} min-h-[100px]`}
                value={pageDraft.paper_copy.body}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    paper_copy: { ...pageDraft.paper_copy, body: e.target.value },
                  })
                }
              />
              <label className="text-xs text-gray-600">Button label</label>
              <input
                className={inputClass}
                value={pageDraft.paper_copy.cta_label}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    paper_copy: { ...pageDraft.paper_copy, cta_label: e.target.value },
                  })
                }
              />
              <label className="text-xs text-gray-600">Button link (path)</label>
              <input
                className={inputClass}
                value={pageDraft.paper_copy.cta_href}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    paper_copy: { ...pageDraft.paper_copy, cta_href: e.target.value },
                  })
                }
              />
            </div>
          )}
        </div>
      </section> */}
    </div>
  );
}
