import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('contact_page_content')
    .select('*')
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
    offices,
    office_hours,
    emergency_text,
    emergency_text_km,
    departments,
    social_heading,
    social_heading_km,
    social_description,
    social_description_km,
    social_links,
  } = body;

  const { data, error } = await supabase
    .from('contact_page_content')
    .update({
      offices,
      office_hours,
      emergency_text,
      emergency_text_km,
      departments,
      social_heading,
      social_heading_km,
      social_description,
      social_description_km,
      social_links,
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
