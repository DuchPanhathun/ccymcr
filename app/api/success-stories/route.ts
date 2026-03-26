import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createClient();
  
  const [headingResult, storiesResult] = await Promise.all([
    supabase
      .from('success_stories_heading')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from('success_stories')
      .select('*')
      .order('display_order', { ascending: true })
  ]);

  if (headingResult.error) {
    return NextResponse.json({ error: headingResult.error.message }, { status: 500 });
  }

  if (storiesResult.error) {
    return NextResponse.json({ error: storiesResult.error.message }, { status: 500 });
  }

  return NextResponse.json({
    heading: headingResult.data,
    stories: storiesResult.data
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { heading, stories, deletedStoryIds } = body;

  // Update heading
  const { data: updatedHeading, error: headingError } = await supabase
    .from('success_stories_heading')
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

  // Delete removed stories
  if (deletedStoryIds && deletedStoryIds.length > 0) {
    const { error: deleteError } = await supabase
      .from('success_stories')
      .delete()
      .in('id', deletedStoryIds);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
  }

  // Update or insert stories
  const updatedStories = [];
  for (const story of stories) {
    if (story.id.startsWith('new-')) {
      const { data, error } = await supabase
        .from('success_stories')
        .insert({
          category: story.category,
          category_color: story.category_color,
          title: story.title,
          person_info: story.person_info,
          quote: story.quote,
          description: story.description,
          image_url: story.image_url,
          display_order: story.display_order,
          updated_by: user.id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedStories.push(data);
    } else {
      const { data, error } = await supabase
        .from('success_stories')
        .update({
          category: story.category,
          category_color: story.category_color,
          title: story.title,
          person_info: story.person_info,
          quote: story.quote,
          description: story.description,
          image_url: story.image_url,
          display_order: story.display_order,
          updated_at: new Date().toISOString(),
          updated_by: user.id,
        })
        .eq('id', story.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      updatedStories.push(data);
    }
  }

  return NextResponse.json({
    heading: updatedHeading,
    stories: updatedStories
  });
}
