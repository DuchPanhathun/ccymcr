import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('home_summary_content')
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
    history_summary,
    mission_summary,
    vision_summary,
    core_values_summary,
    history_summary_km,
    mission_summary_km,
    vision_summary_km,
    core_values_summary_km,
    image
  } = body;

  const { data, error } = await supabase
    .from('home_summary_content')
    .update({
      history_summary,
      mission_summary,
      vision_summary,
      core_values_summary,
      history_summary_km,
      mission_summary_km,
      vision_summary_km,
      core_values_summary_km,
      image,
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
