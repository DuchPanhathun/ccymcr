import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || 'home';
  
  const { data, error } = await supabase
    .from('hero_content')
    .select('*')
    .eq('page', page)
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
    subtitle, 
    title_km,
    subtitle_km,
    primary_cta_text, 
    primary_cta_href, 
    primary_cta_text_km,
    secondary_cta_text, 
    secondary_cta_href, 
    secondary_cta_text_km,
    hero_image, 
    hero_images,
    background_image, 
    background_images 
  } = body;

  const { data, error } = await supabase
    .from('hero_content')
    .update({
      title,
      subtitle,
      title_km,
      subtitle_km,
      primary_cta_text,
      primary_cta_href,
      primary_cta_text_km,
      secondary_cta_text,
      secondary_cta_href,
      secondary_cta_text_km,
      hero_image,
      hero_images,
      background_image,
      background_images,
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
