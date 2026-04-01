import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('host_event_section')
    .select('*')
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
    eyebrow,
    title,
    subtitle,
    description,
    list_items,
    cta_text,
    cta_href,
    eyebrow_km,
    title_km,
    subtitle_km,
    description_km,
    list_items_km,
    cta_text_km,
  } = body;

  const { data, error } = await supabase
    .from('host_event_section')
    .update({
      eyebrow,
      title,
      subtitle,
      description,
      list_items,
      cta_text,
      cta_href,
      eyebrow_km,
      title_km,
      subtitle_km,
      description_km,
      list_items_km,
      cta_text_km,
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
