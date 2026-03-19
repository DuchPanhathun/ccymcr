import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, stepsResult, ctaResult] = await Promise.all([
    supabase
      .from('programs_approach_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('programs_approach_steps')
      .select('*')
      .order('display_order', { ascending: true }),
    supabase
      .from('programs_cta')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  ]);

  if (headingResult.error) {
    return NextResponse.json({ error: headingResult.error.message }, { status: 500 });
  }

  if (stepsResult.error) {
    return NextResponse.json({ error: stepsResult.error.message }, { status: 500 });
  }

  if (ctaResult.error) {
    return NextResponse.json({ error: ctaResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    steps: stepsResult.data,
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
  const { heading, steps, cta, deletedStepIds } = body;

  // Update heading
  const { data: updatedHeading, error: headingError } = await supabase
    .from('programs_approach_heading')
    .update({
      eyebrow: heading.eyebrow,
      title: heading.title,
      subtitle: heading.subtitle,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', heading.id)
    .select()
    .single();

  if (headingError) {
    return NextResponse.json({ error: headingError.message }, { status: 500 });
  }

  // Delete removed steps
  if (deletedStepIds && deletedStepIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('programs_approach_steps')
      .delete()
      .in('id', deletedStepIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert each step
  const updatedSteps = [];
  for (const step of steps) {
    if (step.id.startsWith('new-')) {
      // Insert new step
      const { data, error } = await supabase
        .from('programs_approach_steps')
        .insert({
          step_number: step.step_number,
          title: step.title,
          description: step.description,
          display_order: step.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedSteps.push(data);
    } else {
      // Update existing step
      const { data, error } = await supabase
        .from('programs_approach_steps')
        .update({
          step_number: step.step_number,
          title: step.title,
          description: step.description,
          display_order: step.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', step.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedSteps.push(data);
    }
  }

  // Update CTA
  const { data: updatedCta, error: ctaError } = await supabase
    .from('programs_cta')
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
    heading: updatedHeading,
    steps: updatedSteps,
    cta: updatedCta
  });
}
