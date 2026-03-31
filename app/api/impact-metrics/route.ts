import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, topMetricsResult, detailCardsResult] = await Promise.all([
    supabase
      .from('impact_metrics_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('impact_top_metrics')
      .select('*')
      .order('display_order', { ascending: true }),
    supabase
      .from('impact_detail_cards')
      .select('*')
      .order('display_order', { ascending: true })
  ]);

  if (headingResult.error) {
    return NextResponse.json({ error: headingResult.error.message }, { status: 500 });
  }

  if (topMetricsResult.error) {
    return NextResponse.json({ error: topMetricsResult.error.message }, { status: 500 });
  }

  if (detailCardsResult.error) {
    return NextResponse.json({ error: detailCardsResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    topMetrics: topMetricsResult.data,
    detailCards: detailCardsResult.data
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { heading, topMetrics, detailCards, deletedTopMetricIds, deletedDetailCardIds } = body;

  // Update heading
  const { data: updatedHeading, error: headingError } = await supabase
    .from('impact_metrics_heading')
    .update({
      eyebrow: heading.eyebrow,
      title: heading.title,
      subtitle: heading.subtitle,
      is_visible: heading.is_visible !== false,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', heading.id)
    .select()
    .single();

  if (headingError) {
    return NextResponse.json({ error: headingError.message }, { status: 500 });
  }

  // Delete removed top metrics
  if (deletedTopMetricIds && deletedTopMetricIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('impact_top_metrics')
      .delete()
      .in('id', deletedTopMetricIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert top metrics
  const updatedTopMetrics = [];
  for (const metric of topMetrics) {
    if (metric.id.startsWith('new-')) {
      const { data, error } = await supabase
        .from('impact_top_metrics')
        .insert({
          value: metric.value,
          suffix: metric.suffix,
          label: metric.label,
          icon_name: metric.icon_name,
          display_order: metric.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedTopMetrics.push(data);
    } else {
      const { data, error } = await supabase
        .from('impact_top_metrics')
        .update({
          value: metric.value,
          suffix: metric.suffix,
          label: metric.label,
          icon_name: metric.icon_name,
          display_order: metric.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', metric.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedTopMetrics.push(data);
    }
  }

  // Delete removed detail cards
  if (deletedDetailCardIds && deletedDetailCardIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('impact_detail_cards')
      .delete()
      .in('id', deletedDetailCardIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert detail cards
  const updatedDetailCards = [];
  for (const card of detailCards) {
    if (card.id.startsWith('new-')) {
      const { data, error } = await supabase
        .from('impact_detail_cards')
        .insert({
          value: card.value,
          title: card.title,
          description: card.description,
          color_theme: card.color_theme,
          display_order: card.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedDetailCards.push(data);
    } else {
      const { data, error } = await supabase
        .from('impact_detail_cards')
        .update({
          value: card.value,
          title: card.title,
          description: card.description,
          color_theme: card.color_theme,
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
      updatedDetailCards.push(data);
    }
  }

  return NextResponse.json({
    heading: updatedHeading,
    topMetrics: updatedTopMetrics,
    detailCards: updatedDetailCards
  });
}

export async function PATCH(request: Request) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { id, is_visible } = body as { id?: string; is_visible?: boolean };

  if (!id || typeof is_visible !== 'boolean') {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 });
  }

  const { data: updatedHeading, error: headingError } = await supabase
    .from('impact_metrics_heading')
    .update({
      is_visible,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', id)
    .select()
    .single();

  if (headingError) {
    return NextResponse.json({ error: headingError.message }, { status: 500 });
  }

  return NextResponse.json({ heading: updatedHeading });
}
