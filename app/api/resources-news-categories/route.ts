import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export type NewsCategoryTabItem = {
  id: string;
  label_en: string;
  label_km: string;
};

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('resources_news_category_tabs')
    .select('id, items')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ id: null, items: [] });
  }

  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { id, items } = body as { id: string; items: NewsCategoryTabItem[] };

  if (!id || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'id and non-empty items array required' }, { status: 400 });
  }

  for (const row of items) {
    if (
      typeof row.id !== 'string' ||
      typeof row.label_en !== 'string' ||
      typeof row.label_km !== 'string'
    ) {
      return NextResponse.json({ error: 'Each item needs id, label_en, label_km strings' }, { status: 400 });
    }
  }

  const { data, error } = await supabase
    .from('resources_news_category_tabs')
    .update({
      items,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq('id', id)
    .select('id, items')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
