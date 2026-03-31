import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('about_content')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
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
    story_eyebrow,
    story_title,
    story_paragraph_1,
    story_paragraph_2,
    story_paragraph_3,
    story_eyebrow_km,
    story_title_km,
    story_paragraph_1_km,
    story_paragraph_2_km,
    story_paragraph_3_km,
    story_image,
    approach_title,
    approach_description,
    approach_title_km,
    approach_description_km,
    values_title,
    values_description,
    values_title_km,
    values_description_km,
    impact_title,
    impact_description,
    impact_title_km,
    impact_description_km,
    about_us_heading_km,
  } = body;

  const { data, error } = await supabase
    .from('about_content')
    .update({
      story_eyebrow,
      story_title,
      story_paragraph_1,
      story_paragraph_2,
      story_paragraph_3,
      story_eyebrow_km,
      story_title_km,
      story_paragraph_1_km,
      story_paragraph_2_km,
      story_paragraph_3_km,
      story_image,
      approach_title,
      approach_description,
      approach_title_km,
      approach_description_km,
      values_title,
      values_description,
      values_title_km,
      values_description_km,
      impact_title,
      impact_description,
      impact_title_km,
      impact_description_km,
      about_us_heading_km,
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
