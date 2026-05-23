import { createClient } from '@/lib/supabase/server';
import { collageUrlsFromBody } from '@/lib/eventCollage';
import { NextResponse } from 'next/server';

const EVENT_KM_KEYS = [
  'title_km',
  'date_km',
  'time_km',
  'location_km',
  'description_km',
  'goal_km',
  'spots_km',
] as const;

/** Only includes keys present on `body` so PUT from clients that omit Khmer fields does not clear them. */
function kmFieldsFromBody(body: Record<string, unknown>) {
  const out: Partial<Record<(typeof EVENT_KM_KEYS)[number], string | null>> = {};
  for (const k of EVENT_KM_KEYS) {
    if (k in body) {
      const v = body[k];
      out[k] = v == null || v === '' ? null : String(v);
    }
  }
  return out;
}

export async function GET(request: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get('filter'); // 'upcoming' or 'past'
  
  let query = supabase.from('events').select('*');
  
  const today = new Date().toISOString().split('T')[0];
  
  if (filter === 'upcoming') {
    query = query.gte('date_sort', today);
    query = query.order('display_order', { ascending: true });
  } else if (filter === 'past') {
    query = query.lt('date_sort', today);
    query = query.order('date_sort', { ascending: false, nullsFirst: false });
  } else {
    query = query.order('display_order', { ascending: true });
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const {
    title,
    date,
    time,
    location,
    description,
    category,
    price,
    spots,
    image_url,
    goal,
    display_order,
    date_sort,
    participants_girls,
    participants_boys,
    participants_nonbinary,
    participants_indigenous,
  } = body;
  const collageUrls = collageUrlsFromBody(body);
  const km = kmFieldsFromBody(body as Record<string, unknown>);

  const { data, error } = await supabase
    .from('events')
    .insert({
      title,
      date,
      time,
      location,
      description,
      category,
      price,
      spots,
      image_url,
      collage_image_url: collageUrls[0] ?? null,
      collage_image_urls: collageUrls,
      goal,
      display_order,
      date_sort,
      participants_girls: participants_girls ?? null,
      participants_boys: participants_boys ?? null,
      participants_nonbinary: participants_nonbinary ?? null,
      participants_indigenous: participants_indigenous ?? null,
      ...km,
      updated_by: user.id,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const {
    id,
    title,
    date,
    time,
    location,
    description,
    category,
    price,
    spots,
    image_url,
    goal,
    display_order,
    date_sort,
    participants_girls,
    participants_boys,
    participants_nonbinary,
    participants_indigenous,
  } = body;
  const collageUrls = collageUrlsFromBody(body);
  const km = kmFieldsFromBody(body as Record<string, unknown>);

  const { data, error } = await supabase
    .from('events')
    .update({
      title,
      date,
      time,
      location,
      description,
      category,
      price,
      spots,
      image_url,
      collage_image_url: collageUrls[0] ?? null,
      collage_image_urls: collageUrls,
      goal,
      display_order,
      date_sort,
      participants_girls: participants_girls ?? null,
      participants_boys: participants_boys ?? null,
      participants_nonbinary: participants_nonbinary ?? null,
      participants_indigenous: participants_indigenous ?? null,
      ...km,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
