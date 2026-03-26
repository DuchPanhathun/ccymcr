import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get('filter'); // 'upcoming' or 'past'
  
  let query = supabase.from('events').select('*');
  
  const today = new Date().toISOString().split('T')[0];
  
  if (filter === 'upcoming') {
    query = query.gte('date_sort', today);
  } else if (filter === 'past') {
    query = query.lt('date_sort', today);
  }
  
  query = query.order('display_order', { ascending: true });

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { title, date, time, location, description, category, price, spots, image_url, display_order, date_sort } = body;

  const { data, error } = await supabase
    .from('events')
    .insert({
      title,
      date,
      time,
      location,
      description,
      category,
      price,
      spots,
      image_url,
      display_order,
      date_sort,
      updated_by: user.id,
    })
    .select()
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
  const { id, title, date, time, location, description, category, price, spots, image_url, display_order, date_sort } = body;

  const { data, error } = await supabase
    .from('events')
    .update({
      title,
      date,
      time,
      location,
      description,
      category,
      price,
      spots,
      image_url,
      display_order,
      date_sort,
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

export async function DELETE(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
