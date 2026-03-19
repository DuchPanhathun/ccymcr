import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [commitmentResult, ctaResult] = await Promise.all([
    supabase
      .from('mission_commitment')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('mission_cta')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  ]);

  if (commitmentResult.error) {
    return NextResponse.json({ error: commitmentResult.error.message }, { status: 500 });
  }

  if (ctaResult.error) {
    return NextResponse.json({ error: ctaResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    commitment: commitmentResult.data,
    cta: ctaResult.data
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { commitment, cta } = body;

  // Update commitment
  const { data: updatedCommitment, error: commitmentError } = await supabase
    .from('mission_commitment')
    .update({
      eyebrow: commitment.eyebrow,
      title: commitment.title,
      subtitle: commitment.subtitle,
      paragraph_1: commitment.paragraph_1,
      paragraph_2: commitment.paragraph_2,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', commitment.id)
    .select()
    .single();

  if (commitmentError) {
    return NextResponse.json({ error: commitmentError.message }, { status: 500 });
  }

  // Update CTA
  const { data: updatedCta, error: ctaError } = await supabase
    .from('mission_cta')
    .update({
      title: cta.title,
      description: cta.description,
      primary_button_text: cta.primary_button_text,
      primary_button_href: cta.primary_button_href,
      secondary_button_text: cta.secondary_button_text,
      secondary_button_href: cta.secondary_button_href,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', cta.id)
    .select()
    .single();

  if (ctaError) {
    return NextResponse.json({ error: ctaError.message }, { status: 500 });
  }

  return NextResponse.json({
    commitment: updatedCommitment,
    cta: updatedCta
  });
}
