import { createClient } from '@/lib/supabase/server';
import { isLocalFileLink, LOCAL_FILE_LINK_MESSAGE } from '@/lib/articleLink';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('news_stories')
    .select('*')
    .order('display_order', { ascending: true });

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
  const {
    title,
    description,
    badge,
    badge_color,
    link,
    image_url,
    display_order,
    author,
    read_time,
    featured,
    excerpt,
    category,
    title_km,
    excerpt_km,
    description_km,
    badge_km,
    author_km,
    read_time_km,
  } = body;

  if (typeof link === 'string' && isLocalFileLink(link)) {
    return NextResponse.json({ error: LOCAL_FILE_LINK_MESSAGE }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('news_stories')
    .insert({
      title,
      description,
      badge,
      badge_color,
      link,
      image_url,
      display_order,
      author,
      read_time,
      featured,
      excerpt,
      category,
      title_km,
      excerpt_km,
      description_km,
      badge_km,
      author_km,
      read_time_km,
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
  const {
    id,
    title,
    description,
    badge,
    badge_color,
    link,
    image_url,
    author,
    read_time,
    featured,
    excerpt,
    category,
    title_km,
    excerpt_km,
    description_km,
    badge_km,
    author_km,
    read_time_km,
  } = body;

  if (typeof link === 'string' && isLocalFileLink(link)) {
    return NextResponse.json({ error: LOCAL_FILE_LINK_MESSAGE }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('news_stories')
    .update({
      title,
      description,
      badge,
      badge_color,
      link,
      image_url,
      author,
      read_time,
      featured,
      excerpt,
      category,
      title_km,
      excerpt_km,
      description_km,
      badge_km,
      author_km,
      read_time_km,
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
    .from('news_stories')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
