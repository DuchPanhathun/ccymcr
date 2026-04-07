import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('site_metadata')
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
    site_title,
    site_title_template,
    site_description,
    keywords,
    og_title,
    og_description,
    og_image,
    twitter_title,
    twitter_description,
    twitter_creator,
    org_name,
    org_alternate_name,
    org_description,
    org_logo,
    org_founding_date,
    org_email,
    org_address_country,
    org_address_region,
    org_facebook_url,
  } = body;

  const { data, error } = await supabase
    .from('site_metadata')
    .update({
      site_title,
      site_title_template,
      site_description,
      keywords,
      og_title,
      og_description,
      og_image,
      twitter_title,
      twitter_description,
      twitter_creator,
      org_name,
      org_alternate_name,
      org_description,
      org_logo,
      org_founding_date,
      org_email,
      org_address_country,
      org_address_region,
      org_facebook_url,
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
