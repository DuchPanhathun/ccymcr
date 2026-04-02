'use client';

import { useState, useEffect } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useSiteLanguage } from '@/lib/useSiteLanguage';

interface VideoStory {
  id: string;
  title: string;
  youtube_url: string;
  duration: string;
  display_order: number;
  title_km?: string | null;
  duration_km?: string | null;
}

function pickLocalized(
  isKhmer: boolean,
  en: string,
  km: string | null | undefined
): string {
  if (isKhmer && km?.trim()) return km;
  return en;
}

export default function EditableVideoStories() {
  const [videos, setVideos] = useState<VideoStory[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoStory | null>(null);
  const [isAddingVideo, setIsAddingVideo] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const language = useSiteLanguage();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    fetchVideos();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setIsAuthenticated(!!user);
  };

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/video-stories');
      if (!response.ok) throw new Error('Failed to fetch videos');
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  };

  const extractYouTubeVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleEditVideo = (video: VideoStory) => {
    setEditingVideo({ ...video });
    setIsAddingVideo(false);
  };

  const handleAddNewVideo = () => {
    setEditingVideo({
      id: '',
      title: '',
      title_km: '',
      youtube_url: '',
      duration: '0:00',
      duration_km: '',
      display_order: videos.length + 1,
    });
    setIsAddingVideo(true);
  };

  const handleSaveVideo = async () => {
    if (!editingVideo) return;

    const videoId = extractYouTubeVideoId(editingVideo.youtube_url);
    if (!videoId) {
      alert('Please enter a valid YouTube URL or video ID');
      return;
    }

    const normalizedUrl = `https://www.youtube.com/watch?v=${videoId}`;

    setIsSaving(true);
    try {
      const response = await fetch('/api/video-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...editingVideo,
          youtube_url: normalizedUrl,
        }),
      });

      if (!response.ok) throw new Error('Failed to save video');

      await fetchVideos();
      setEditingVideo(null);
      setIsAddingVideo(false);
    } catch (error) {
      console.error('Error saving video:', error);
      alert('Failed to save video');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;

    try {
      const response = await fetch(`/api/video-stories?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete video');

      await fetchVideos();
    } catch (error) {
      console.error('Error deleting video:', error);
      alert('Failed to delete video');
    }
  };

  const displayedVideos = isExpanded ? videos : videos.slice(0, 6);
  const isKhmer = language === 'km';

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6">
        {isAuthenticated && (
          <div className="flex justify-end mb-6">
            {isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
              >
                {isKhmer ? 'បញ្ចប់ការកែ' : 'Done'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all"
                title={isKhmer ? 'កែវីដេអូ' : 'Edit Videos'}
                aria-label={isKhmer ? 'កែវីដេអូ' : 'Edit Videos'}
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
            )}
          </div>
        )}

        <div className={`text-center mb-12 ${isKhmer ? 'font-khmer' : ''}`}>
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">
            {isKhmer ? 'រឿងវីដេអូ' : 'Video Stories'}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {isKhmer ? 'មើលឥទ្ធិពលរបស់យើង' : 'Watch Our Impact'}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {isKhmer
              ? 'ស្តាប់ផ្ទាល់ពីសហគមន៍ដែលយើងបម្រើ។'
              : 'Hear directly from the communities we serve.'}
          </p>
        </div>

        {isEditing && (
          <div className="flex justify-center mb-8">
            <button
              onClick={handleAddNewVideo}
              className={`px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-semibold shadow-lg ${isKhmer ? 'font-khmer' : ''}`}
            >
              {isKhmer ? '+ បន្ថែមវីដេអូថ្មី' : '+ Add New Video'}
            </button>
          </div>
        )}

        <div className={`${isExpanded ? 'max-h-[800px] overflow-y-auto' : ''} transition-all`}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedVideos.map((video) => {
              const videoId = extractYouTubeVideoId(video.youtube_url);
              const thumbnailUrl = videoId
                ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                : '';
              const displayTitle = pickLocalized(isKhmer, video.title, video.title_km);
              const displayDuration = pickLocalized(isKhmer, video.duration, video.duration_km);
              const titleIsKhmer = isKhmer && !!video.title_km?.trim();
              const durationIsKhmer = isKhmer && !!video.duration_km?.trim();

              return (
                <div key={video.id} className="relative">
                  {isEditing && (
                    <div className="absolute -top-2 -right-2 z-10 flex gap-1">
                      <button
                        onClick={() => handleEditVideo(video)}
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
                        onClick={() => handleDeleteVideo(video.id)}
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

                  <a
                    href={video.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer"
                  >
                    <div className="aspect-video relative flex items-center justify-center">
                      {thumbnailUrl ? (
                        <img
                          src={thumbnailUrl}
                          alt={displayTitle}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-secondary-blue/20 to-primary/20" />
                      )}
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                      <div className="absolute w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-8 h-8 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span
                        className={`absolute top-4 right-4 px-2 py-1 bg-black/70 text-white text-xs rounded ${durationIsKhmer ? 'font-khmer' : ''}`}
                      >
                        {displayDuration}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3
                        className={`font-bold text-gray-900 group-hover:text-primary transition-colors ${titleIsKhmer ? 'font-khmer' : ''}`}
                      >
                        {displayTitle}
                      </h3>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {videos.length > 6 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`px-8 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold shadow-lg ${isKhmer ? 'font-khmer' : ''}`}
            >
              {isKhmer
                ? isExpanded
                  ? 'មើលតិចជាង'
                  : `មើលបន្ថែម (${videos.length - 6} វីដេអូ)`
                : isExpanded
                  ? 'View Less'
                  : `View More (${videos.length - 6} more videos)`}
            </button>
          </div>
        )}
      </div>

      {/* Edit Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full my-8 p-6 relative">
              <h3 className="text-2xl font-bold mb-6">
                {isAddingVideo ? 'Add New Video' : 'Edit Video'}
              </h3>

              <div className="space-y-4">
                <p className="text-sm text-gray-500">
                  Optional Khmer fields: when the site language is Khmer, they are shown when filled; otherwise English is used.
                </p>
                <div>
                  <label className="block text-sm font-semibold mb-2">Video title (English)</label>
                  <input
                    type="text"
                    value={editingVideo.title}
                    onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., A Day at Our School in Kenya"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Video title (Khmer)</label>
                  <input
                    type="text"
                    value={editingVideo.title_km ?? ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, title_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    placeholder="ឧ. ថ្ងៃមួយនៅសាលារបស់យើងនៅកេនយ៉ា"
                    lang="km"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">YouTube URL or Video ID</label>
                  <input
                    type="text"
                    value={editingVideo.youtube_url}
                    onChange={(e) => setEditingVideo({ ...editingVideo, youtube_url: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="https://www.youtube.com/watch?v=... or video ID"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter a YouTube URL (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ) or just the video ID
                  </p>
                  {editingVideo.youtube_url && extractYouTubeVideoId(editingVideo.youtube_url) && (
                    <div className="mt-3 rounded-lg overflow-hidden">
                      <img
                        src={`https://img.youtube.com/vi/${extractYouTubeVideoId(editingVideo.youtube_url)}/maxresdefault.jpg`}
                        alt="Video preview"
                        className="w-full aspect-video object-cover"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Duration (English)</label>
                  <input
                    type="text"
                    value={editingVideo.duration}
                    onChange={(e) => setEditingVideo({ ...editingVideo, duration: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="e.g., 4:32"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Duration (Khmer)</label>
                  <input
                    type="text"
                    value={editingVideo.duration_km ?? ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, duration_km: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none font-khmer"
                    placeholder="ឧ. ៤:៣២"
                    lang="km"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Display order</label>
                  <input
                    type="number"
                    value={editingVideo.display_order}
                    onChange={(e) => setEditingVideo({ ...editingVideo, display_order: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                    placeholder="1, 2, 3..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setEditingVideo(null);
                    setIsAddingVideo(false);
                  }}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveVideo}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#0d8a40] transition-all font-semibold disabled:opacity-50"
                  disabled={isSaving || !editingVideo.title || !editingVideo.youtube_url}
                >
                  {isSaving ? 'Saving...' : isAddingVideo ? 'Add Video' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
