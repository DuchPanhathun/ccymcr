import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('mission_content')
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
    mission_eyebrow,
    mission_title,
    mission_paragraph_1,
    mission_paragraph_2,
    mission_image,
    vision_eyebrow,
    vision_title,
    vision_paragraph_1,
    vision_paragraph_2,
    vision_image
  } = body;

  const { data, error } = await supabase
    .from('mission_content')
    .update({
      mission_eyebrow,
      mission_title,
      mission_paragraph_1,
      mission_paragraph_2,
      mission_image,
      vision_eyebrow,
      vision_title,
      vision_paragraph_1,
      vision_paragraph_2,
      vision_image,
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
