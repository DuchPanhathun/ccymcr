'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';

interface SiteMetadataContent {
  id: string;
  site_title: string;
  site_title_template: string;
  site_description: string;
  keywords: string[];
  og_title: string;
  og_description: string;
  og_image: string;
  twitter_title: string;
  twitter_description: string;
  twitter_creator: string;
  org_name: string;
  org_alternate_name: string;
  org_description: string;
  org_logo: string;
  org_founding_date: string;
  org_email: string;
  org_address_country: string;
  org_address_region: string;
  org_facebook_url: string;
}

export default function EditableSiteMetadata() {
  const [content, setContent] = useState<SiteMetadataContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editForm, setEditForm] = useState<SiteMetadataContent | null>(null);
  const [keywordsText, setKeywordsText] = useState('');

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
    const response = await fetch('/api/site-metadata');
    if (response.ok) {
      const data = await response.json();
      setContent(data);
      setEditForm(data);
      setKeywordsText(Array.isArray(data.keywords) ? data.keywords.join(', ') : '');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(content);
    if (content) {
      setKeywordsText(Array.isArray(content.keywords) ? content.keywords.join(', ') : '');
    }
  };

  const handleSave = async () => {
    if (!editForm) return;

    setIsSaving(true);
    try {
      const keywords = keywordsText
        .split(',')
        .map(k => k.trim())
        .filter(k => k.length > 0);

      const response = await fetch('/api/site-metadata', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...editForm, keywords }),
      });

      if (response.ok) {
        const updatedContent = await response.json();
        setContent(updatedContent);
        setEditForm(updatedContent);
        setKeywordsText(Array.isArray(updatedContent.keywords) ? updatedContent.keywords.join(', ') : '');
        setIsEditing(false);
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

  if (!isAuthenticated) return null;

  const inputClass = "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const textareaClass = "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const sectionClass = "bg-white rounded-xl border border-gray-200 p-6 space-y-4";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Site Metadata & SEO</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage your site&apos;s SEO metadata, OpenGraph, Twitter cards, and organization schema.
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit Metadata
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      {!content ? (
        <div className="text-center py-12 text-gray-500">Loading metadata...</div>
      ) : !isEditing ? (
        /* View Mode */
        <div className="space-y-6">
          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">General</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div><span className="font-medium text-gray-600">Title:</span> <span className="text-gray-900">{content.site_title}</span></div>
              <div><span className="font-medium text-gray-600">Template:</span> <span className="text-gray-900">{content.site_title_template}</span></div>
            </div>
            <div className="text-sm"><span className="font-medium text-gray-600">Description:</span> <span className="text-gray-900">{content.site_description}</span></div>
            <div className="text-sm">
              <span className="font-medium text-gray-600">Keywords:</span>{' '}
              <span className="text-gray-900">
                {Array.isArray(content.keywords) ? content.keywords.map((kw, i) => (
                  <span key={i} className="inline-block bg-gray-100 text-gray-700 rounded px-2 py-0.5 text-xs mr-1 mb-1">{kw}</span>
                )) : '—'}
              </span>
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">OpenGraph</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div><span className="font-medium text-gray-600">Title:</span> <span className="text-gray-900">{content.og_title}</span></div>
              <div><span className="font-medium text-gray-600">Image:</span> <span className="text-gray-900">{content.og_image}</span></div>
            </div>
            <div className="text-sm"><span className="font-medium text-gray-600">Description:</span> <span className="text-gray-900">{content.og_description}</span></div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">Twitter Card</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div><span className="font-medium text-gray-600">Title:</span> <span className="text-gray-900">{content.twitter_title}</span></div>
              <div><span className="font-medium text-gray-600">Creator:</span> <span className="text-gray-900">{content.twitter_creator}</span></div>
            </div>
            <div className="text-sm"><span className="font-medium text-gray-600">Description:</span> <span className="text-gray-900">{content.twitter_description}</span></div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">Organization Schema</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div><span className="font-medium text-gray-600">Name:</span> <span className="text-gray-900">{content.org_name}</span></div>
              <div><span className="font-medium text-gray-600">Short Name:</span> <span className="text-gray-900">{content.org_alternate_name}</span></div>
              <div><span className="font-medium text-gray-600">Email:</span> <span className="text-gray-900">{content.org_email}</span></div>
              <div><span className="font-medium text-gray-600">Founded:</span> <span className="text-gray-900">{content.org_founding_date}</span></div>
              <div><span className="font-medium text-gray-600">Country:</span> <span className="text-gray-900">{content.org_address_country}</span></div>
              <div><span className="font-medium text-gray-600">Region:</span> <span className="text-gray-900">{content.org_address_region}</span></div>
              <div><span className="font-medium text-gray-600">Logo:</span> <span className="text-gray-900">{content.org_logo}</span></div>
              <div><span className="font-medium text-gray-600">Facebook:</span> <span className="text-gray-900">{content.org_facebook_url}</span></div>
            </div>
            <div className="text-sm"><span className="font-medium text-gray-600">Description:</span> <span className="text-gray-900">{content.org_description}</span></div>
          </div>
        </div>
      ) : (
        /* Edit Mode */
        <div className="space-y-6">
          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">General</h3>
            <div>
              <label className={labelClass}>Site Title</label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.site_title || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, site_title: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>Title Template <span className="text-gray-400 font-normal">(use %s for page title)</span></label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.site_title_template || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, site_title_template: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea
                rows={3}
                className={textareaClass}
                value={editForm?.site_description || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, site_description: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>Keywords <span className="text-gray-400 font-normal">(comma-separated)</span></label>
              <textarea
                rows={2}
                className={textareaClass}
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
              />
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">OpenGraph</h3>
            <div>
              <label className={labelClass}>OG Title</label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.og_title || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, og_title: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>OG Description</label>
              <textarea
                rows={3}
                className={textareaClass}
                value={editForm?.og_description || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, og_description: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>OG Image Path</label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.og_image || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, og_image: e.target.value } : prev)}
              />
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">Twitter Card</h3>
            <div>
              <label className={labelClass}>Twitter Title</label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.twitter_title || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, twitter_title: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>Twitter Description</label>
              <textarea
                rows={3}
                className={textareaClass}
                value={editForm?.twitter_description || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, twitter_description: e.target.value } : prev)}
              />
            </div>
            <div>
              <label className={labelClass}>Twitter Creator Handle</label>
              <input
                type="text"
                className={inputClass}
                value={editForm?.twitter_creator || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, twitter_creator: e.target.value } : prev)}
              />
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-lg font-semibold text-gray-800">Organization Schema (structured data)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Organization Name</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_name || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_name: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Short Name</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_alternate_name || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_alternate_name: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  className={inputClass}
                  value={editForm?.org_email || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_email: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Founding Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_founding_date || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_founding_date: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_address_country || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_address_country: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Region</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_address_region || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_address_region: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Logo Path</label>
                <input
                  type="text"
                  className={inputClass}
                  value={editForm?.org_logo || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_logo: e.target.value } : prev)}
                />
              </div>
              <div>
                <label className={labelClass}>Facebook URL</label>
                <input
                  type="url"
                  className={inputClass}
                  value={editForm?.org_facebook_url || ''}
                  onChange={(e) => setEditForm(prev => prev ? { ...prev, org_facebook_url: e.target.value } : prev)}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Organization Description</label>
              <textarea
                rows={3}
                className={textareaClass}
                value={editForm?.org_description || ''}
                onChange={(e) => setEditForm(prev => prev ? { ...prev, org_description: e.target.value } : prev)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
