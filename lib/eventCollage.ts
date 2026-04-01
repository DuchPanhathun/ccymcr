/** Resolve collage URLs from an API request body (array preferred, else legacy single URL). */
export function collageUrlsFromBody(body: {
  collage_image_urls?: unknown;
  collage_image_url?: string | null;
}): string[] {
  if (Array.isArray(body.collage_image_urls)) {
    return body.collage_image_urls.filter((u): u is string => typeof u === 'string' && u.trim() !== '');
  }
  if (typeof body.collage_image_url === 'string' && body.collage_image_url.trim()) {
    return [body.collage_image_url.trim()];
  }
  return [];
}

/** Normalize collage URLs from DB row (JSON array + legacy single column). */
export function getCollageUrls(row: {
  collage_image_urls?: unknown;
  collage_image_url?: string | null;
}): string[] {
  const raw = row.collage_image_urls;
  if (Array.isArray(raw)) {
    const out: string[] = [];
    for (const item of raw) {
      if (typeof item === 'string' && item.trim()) out.push(item.trim());
    }
    if (out.length > 0) return out;
  }
  if (typeof row.collage_image_url === 'string' && row.collage_image_url.trim()) {
    return [row.collage_image_url.trim()];
  }
  return [];
}
