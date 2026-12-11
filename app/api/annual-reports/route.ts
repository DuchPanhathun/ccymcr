import { createClient } from "@/lib/supabase/server";
import { isLocalFileLink, LOCAL_FILE_LINK_MESSAGE } from "@/lib/articleLink";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("annual_reports")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const {
    year,
    title,
    description,
    highlights,
    pdf_url,
    pdf_size,
    online_url,
    display_order,
    title_km,
    description_km,
    highlights_km,
  } = body;

  if ([pdf_url, online_url].some((url) => typeof url === "string" && isLocalFileLink(url))) {
    return NextResponse.json({ error: LOCAL_FILE_LINK_MESSAGE }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("annual_reports")
    .insert({
      year,
      title,
      description,
      highlights: Array.isArray(highlights) ? highlights : [],
      pdf_url: pdf_url ?? null,
      pdf_size: pdf_size ?? null,
      online_url: online_url ?? null,
      display_order: display_order ?? 0,
      title_km: title_km ?? null,
      description_km: description_km ?? null,
      highlights_km: Array.isArray(highlights_km) ? highlights_km : null,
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
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const {
    id,
    year,
    title,
    description,
    highlights,
    pdf_url,
    pdf_size,
    online_url,
    display_order,
    title_km,
    description_km,
    highlights_km,
  } = body;

  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  if ([pdf_url, online_url].some((url) => typeof url === "string" && isLocalFileLink(url))) {
    return NextResponse.json({ error: LOCAL_FILE_LINK_MESSAGE }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("annual_reports")
    .update({
      year,
      title,
      description,
      highlights: Array.isArray(highlights) ? highlights : [],
      pdf_url: pdf_url ?? null,
      pdf_size: pdf_size ?? null,
      online_url: online_url ?? null,
      display_order: display_order ?? 0,
      title_km: title_km ?? null,
      description_km: description_km ?? null,
      highlights_km: Array.isArray(highlights_km) ? highlights_km : null,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID is required" }, { status: 400 });
  }

  const { error } = await supabase.from("annual_reports").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
