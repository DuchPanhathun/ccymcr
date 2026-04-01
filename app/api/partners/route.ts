import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, partnersResult] = await Promise.all([
    supabase
      .from('partners_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('partners')
      .select('*')
      .order('row_number, display_order', { ascending: true })
  ]);

  if (headingResult.error || partnersResult.error) {
    return NextResponse.json({ 
      error: headingResult.error?.message || partnersResult.error?.message 
    }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    partners: partnersResult.data
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { heading, partnersRowOne, partnersRowTwo, deletedIds } = body;

  if (deletedIds && deletedIds.length > 0) {
    const validIds = deletedIds.filter((id: string) => !id.startsWith('new-'));
    if (validIds.length > 0) {
      await supabase
        .from('partners')
        .delete()
        .in('id', validIds);
    }
  }

  if (heading && heading.id) {
    await supabase
      .from('partners_heading')
      .update({
        title: heading.title,
        subtitle: heading.subtitle,
        title_km: heading.title_km ?? null,
        subtitle_km: heading.subtitle_km ?? null,
        updated_at: new Date().toISOString(),
        updated_by: user.id,
      })
      .eq('id', heading.id);
  }

  const allPartners = [...partnersRowOne, ...partnersRowTwo];
  
  for (const partner of allPartners) {
    if (partner.id.startsWith('new-')) {
      await supabase
        .from('partners')
        .insert({
          name: partner.name,
          name_km: partner.name_km ?? null,
          logo_url: partner.logo_url,
          row_number: partner.row_number,
          display_order: partner.display_order,
          updated_by: user.id,
        });
    } else {
      await supabase
        .from('partners')
        .update({
          name: partner.name,
          name_km: partner.name_km ?? null,
          logo_url: partner.logo_url,
          row_number: partner.row_number,
          display_order: partner.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', partner.id);
    }
  }

  const [updatedHeading, updatedPartners] = await Promise.all([
    supabase
      .from('partners_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('partners')
      .select('*')
      .order('row_number, display_order', { ascending: true })
  ]);

  return NextResponse.json({
    heading: updatedHeading.data,
    partners: updatedPartners.data
  });
}
