import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('where_we_do_content')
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
    scope_title_km,
    scope_content_km,
    scope_title_en,
    scope_content_en,
    target_group_title_km,
    target_group_content_km,
    target_group_title_en,
    target_group_content_en,
    target_group_image,
    implementation_approaches,
    current_provinces,
    current_clubs,
    current_members,
    current_girls,
    current_nonbinary,
    current_indigenous,
    current_boys,
    current_ethnic_minority,
    target_provinces,
    target_clubs,
    target_members,
    target_girls_percent,
    target_nonbinary_percent,
    target_disability_percent,
    target_indigenous_percent,
    target_minority_percent,
    current_province_names,
    target_province_names,
    selected_province_ids,
    beneficiary_group_1_title_en,
    beneficiary_group_1_title_km,
    beneficiary_group_1_description_en,
    beneficiary_group_1_description_km,
    beneficiary_group_2_title_en,
    beneficiary_group_2_title_km,
    beneficiary_group_2_description_en,
    beneficiary_group_2_description_km,
  } = body;

  const { data, error } = await supabase
    .from('where_we_do_content')
    .update({
      scope_title_km,
      scope_content_km,
      scope_title_en,
      scope_content_en,
      target_group_title_km,
      target_group_content_km,
      target_group_title_en,
      target_group_content_en,
      target_group_image,
      implementation_approaches,
      current_provinces,
      current_clubs,
      current_members,
      current_girls,
      current_nonbinary,
      current_indigenous,
      current_boys,
      current_ethnic_minority,
      target_provinces,
      target_clubs,
      target_members,
      target_girls_percent,
      target_nonbinary_percent,
      target_disability_percent,
      target_indigenous_percent,
      target_minority_percent,
      current_province_names,
      target_province_names,
      selected_province_ids,
      beneficiary_group_1_title_en,
      beneficiary_group_1_title_km,
      beneficiary_group_1_description_en,
      beneficiary_group_1_description_km,
      beneficiary_group_2_title_en,
      beneficiary_group_2_title_km,
      beneficiary_group_2_description_en,
      beneficiary_group_2_description_km,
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
