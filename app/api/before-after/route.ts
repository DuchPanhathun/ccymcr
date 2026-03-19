import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, cardsResult, ctaResult] = await Promise.all([
    supabase
      .from('before_after_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('before_after_cards')
      .select('*')
      .order('display_order', { ascending: true }),
    supabase
      .from('impact_cta')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  ]);

  if (headingResult.error) {
    return NextResponse.json({ error: headingResult.error.message }, { status: 500 });
  }

  if (cardsResult.error) {
    return NextResponse.json({ error: cardsResult.error.message }, { status: 500 });
  }

  if (ctaResult.error) {
    return NextResponse.json({ error: ctaResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    cards: cardsResult.data,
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
  const { heading, cards, cta, deletedCardIds } = body;

  // Update heading
  const { data: updatedHeading, error: headingError } = await supabase
    .from('before_after_heading')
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

  // Delete removed cards
  if (deletedCardIds && deletedCardIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('before_after_cards')
      .delete()
      .in('id', deletedCardIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert cards
  const updatedCards = [];
  for (const card of cards) {
    if (card.id.startsWith('new-')) {
      const { data, error } = await supabase
        .from('before_after_cards')
        .insert({
          title: card.title,
          description: card.description,
          badge: card.badge,
          badge_color: card.badge_color,
          display_order: card.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedCards.push(data);
    } else {
      const { data, error } = await supabase
        .from('before_after_cards')
        .update({
          title: card.title,
          description: card.description,
          badge: card.badge,
          badge_color: card.badge_color,
          display_order: card.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', card.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedCards.push(data);
    }
  }

  // Update CTA
  const { data: updatedCta, error: ctaError } = await supabase
    .from('impact_cta')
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
    cards: updatedCards,
    cta: updatedCta
  });
}
