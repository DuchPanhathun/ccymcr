import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .order('display_order', { ascending: true });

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
    description,
    badge,
    badge_color,
    link,
    footer_text,
    display_order,
    category,
    countries,
    beneficiaries,
    goal,
    priority_activities,
    image,
    images,
    gallery_images,
    title_km,
    description_km,
    badge_km,
    goal_km,
    priority_activities_km,
    beneficiaries_km,
    footer_text_km,
  } = body;

  const { data, error } = await supabase
    .from('programs')
    .insert({
      title,
      description,
      badge,
      badge_color,
      link,
      footer_text,
      display_order,
      category,
      countries,
      beneficiaries,
      goal,
      priority_activities,
      image,
      images,
      gallery_images,
      title_km,
      description_km,
      badge_km,
      goal_km,
      priority_activities_km,
      beneficiaries_km,
      footer_text_km,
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
    description,
    badge,
    badge_color,
    link,
    footer_text,
    category,
    countries,
    beneficiaries,
    goal,
    priority_activities,
    image,
    images,
    gallery_images,
    title_km,
    description_km,
    badge_km,
    goal_km,
    priority_activities_km,
    beneficiaries_km,
    footer_text_km,
  } = body;

  const { data, error } = await supabase
    .from('programs')
    .update({
      title,
      description,
      badge,
      badge_color,
      link,
      footer_text,
      category,
      countries,
      beneficiaries,
      goal,
      priority_activities,
      image,
      images,
      gallery_images,
      title_km,
      description_km,
      badge_km,
      goal_km,
      priority_activities_km,
      beneficiaries_km,
      footer_text_km,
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
    .from('programs')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
