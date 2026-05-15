import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import EditablePastEventDetail, { type PastEventDetailInitial } from '@/components/EditablePastEventDetail';
import { getCollageUrls } from '@/lib/eventCollage';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from('events').select('title').eq('id', id).maybeSingle();
  if (!data?.title) {
    return { title: 'Past event' };
  }
  return { title: `${data.title} | Past event` };
}

export default async function PastEventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event, error } = await supabase.from('events').select('*').eq('id', id).maybeSingle();

  if (error || !event) {
    notFound();
  }

  const row = event as Record<string, unknown>;
  const today = new Date().toISOString().split('T')[0];
  const dateSort = typeof row.date_sort === 'string' ? row.date_sort : '';
  if (!dateSort || dateSort >= today) {
    notFound();
  }

  const str = (k: string) => (row[k] != null ? String(row[k]) : null);

  const initialEvent: PastEventDetailInitial = {
    id: String(row.id),
    title: String(row.title ?? ''),
    date: String(row.date ?? ''),
    time: row.time != null ? String(row.time) : null,
    location: row.location != null ? String(row.location) : null,
    description: row.description != null ? String(row.description) : null,
    goal: row.goal != null ? String(row.goal) : null,
    spots: row.spots != null ? String(row.spots) : null,
    title_km: str('title_km'),
    date_km: str('date_km'),
    time_km: str('time_km'),
    location_km: str('location_km'),
    description_km: str('description_km'),
    goal_km: str('goal_km'),
    spots_km: str('spots_km'),
    image_url: row.image_url != null ? String(row.image_url) : null,
    collage_image_urls: getCollageUrls({
      collage_image_urls: row.collage_image_urls,
      collage_image_url: row.collage_image_url != null ? String(row.collage_image_url) : null,
    }),
    date_sort: row.date_sort != null ? String(row.date_sort) : null,
    display_order: typeof row.display_order === 'number' ? row.display_order : Number(row.display_order) || 0,
    category: String(row.category ?? 'Past Event'),
    price: String(row.price ?? ''),
    participants_girls: row.participants_girls != null ? Number(row.participants_girls) : null,
    participants_boys: row.participants_boys != null ? Number(row.participants_boys) : null,
    participants_nonbinary: row.participants_nonbinary != null ? Number(row.participants_nonbinary) : null,
    participants_indigenous: row.participants_indigenous != null ? Number(row.participants_indigenous) : null,
  };

  return <EditablePastEventDetail initialEvent={initialEvent} />;
}
