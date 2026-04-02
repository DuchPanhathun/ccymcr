import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import type { TransparencyPageContent } from "@/lib/resourcesTransparency";

/** PostgREST / Postgres when the table has not been migrated yet */
function isMissingTableError(err: { message?: string } | null): boolean {
  if (!err?.message) return false;
  const m = err.message.toLowerCase();
  return (
    m.includes("does not exist") ||
    m.includes("schema cache") ||
    m.includes("could not find the table")
  );
}

const MIGRATION_HINT =
  "Apply SQL migrations (e.g. supabase/migrations/077_ensure_resources_transparency_page.sql for titles, or 076_resources_transparency.sql for full transparency tables).";

export async function GET() {
  const supabase = await createClient();

  const [reportsRes, docsRes, pageRes] = await Promise.all([
    supabase.from("annual_reports").select("*").order("display_order", { ascending: true }),
    supabase.from("financial_documents").select("*").order("display_order", { ascending: true }),
    supabase.from("resources_transparency_page").select("id, content").order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);

  let migrationNeeded = false;

  let annualReports: unknown[] = [];
  if (reportsRes.error) {
    if (isMissingTableError(reportsRes.error)) {
      migrationNeeded = true;
    } else {
      return NextResponse.json({ error: reportsRes.error.message }, { status: 500 });
    }
  } else {
    annualReports = reportsRes.data ?? [];
  }

  let financialDocuments: unknown[] = [];
  if (docsRes.error) {
    if (isMissingTableError(docsRes.error)) {
      migrationNeeded = true;
    } else {
      return NextResponse.json({ error: docsRes.error.message }, { status: 500 });
    }
  } else {
    financialDocuments = docsRes.data ?? [];
  }

  let page: { id: string; content: TransparencyPageContent } | null = null;
  if (pageRes.error) {
    if (isMissingTableError(pageRes.error)) {
      migrationNeeded = true;
    } else {
      return NextResponse.json({ error: pageRes.error.message }, { status: 500 });
    }
  } else if (pageRes.data) {
    page = {
      id: pageRes.data.id,
      content: pageRes.data.content as TransparencyPageContent,
    };
  }

  return NextResponse.json({
    annualReports,
    financialDocuments,
    page,
    migrationNeeded,
  });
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
  const { id, content } = body as { id: string; content: TransparencyPageContent };

  if (!id || !content || typeof content !== "object") {
    return NextResponse.json({ error: "id and content object required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("resources_transparency_page")
    .update({
      content,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    })
    .eq("id", id)
    .select("id, content")
    .single();

  if (error) {
    if (isMissingTableError(error)) {
      return NextResponse.json({ error: error.message, migrationHint: MIGRATION_HINT }, { status: 503 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ id: data.id, content: data.content as TransparencyPageContent });
}

/** Create singleton page row when migration exists but row was never inserted. */
export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { content } = body as { content: TransparencyPageContent };

  if (!content || typeof content !== "object") {
    return NextResponse.json({ error: "content object required" }, { status: 400 });
  }

  const { data: existing, error: existingErr } = await supabase
    .from("resources_transparency_page")
    .select("id")
    .limit(1)
    .maybeSingle();

  if (existingErr) {
    if (isMissingTableError(existingErr)) {
      return NextResponse.json({ error: existingErr.message, migrationHint: MIGRATION_HINT }, { status: 503 });
    }
    return NextResponse.json({ error: existingErr.message }, { status: 500 });
  }

  if (existing) {
    return NextResponse.json({ error: "Page row already exists; use PUT to update" }, { status: 409 });
  }

  const { data, error } = await supabase
    .from("resources_transparency_page")
    .insert({
      content,
      updated_by: user.id,
    })
    .select("id, content")
    .single();

  if (error) {
    if (isMissingTableError(error)) {
      return NextResponse.json({ error: error.message, migrationHint: MIGRATION_HINT }, { status: 503 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ id: data.id, content: data.content as TransparencyPageContent });
}
