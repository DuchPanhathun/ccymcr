import type { ImageLoaderProps } from 'next/image';

/**
 * Routes Supabase Storage URLs through the image transformation API so Next.js
 * fetches a resized JPEG instead of the full original (avoids the 7s remote
 * fetch timeout on large uploads).
 */
export default function supabaseImageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith('http')) return src;
  try {
    const url = new URL(src);
    if (!url.hostname.endsWith('.supabase.co')) return src;
    if (url.pathname.includes('/render/image/public/')) return src;

    const m = url.pathname.match(/^\/storage\/v1\/object\/public\/(.+)$/);
    if (!m) return src;

    url.pathname = `/storage/v1/render/image/public/${m[1]}`;
    const w = Math.min(width, 1920);
    url.searchParams.set('width', String(w));
    url.searchParams.set('quality', String(quality ?? 75));
    // Next.js only passes width; Supabase defaults to resize=cover, which crops
    // non-square assets (e.g. wide logos). Contain scales to fit without cropping.
    url.searchParams.set('resize', 'contain');
    return url.href;
  } catch {
    return src;
  }
}
