import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, valuesResult] = await Promise.all([
    supabase
      .from('core_values_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('core_values')
      .select('*')
      .order('display_order', { ascending: true })
  ]);

  if (headingResult.error) {
    return NextResponse.json({ error: headingResult.error.message }, { status: 500 });
  }

  if (valuesResult.error) {
    return NextResponse.json({ error: valuesResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    values: valuesResult.data
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { heading, values, deletedIds } = body;

  // Update heading
  const { data: updatedHeading, error: headingError } = await supabase
    .from('core_values_heading')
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

  // Delete removed values
  if (deletedIds && deletedIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('core_values')
      .delete()
      .in('id', deletedIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert each value
  const updatedValues = [];
  for (const value of values) {
    if (value.id.startsWith('new-')) {
      // Insert new value
      const { data, error } = await supabase
        .from('core_values')
        .insert({
          title: value.title,
          description: value.description,
          icon_name: value.icon_name,
          color_theme: value.color_theme,
          display_order: value.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedValues.push(data);
    } else {
      // Update existing value
      const { data, error } = await supabase
        .from('core_values')
        .update({
          title: value.title,
          description: value.description,
          icon_name: value.icon_name,
          color_theme: value.color_theme,
          display_order: value.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', value.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedValues.push(data);
    }
  }

  return NextResponse.json({
    heading: updatedHeading,
    values: updatedValues
  });
}
