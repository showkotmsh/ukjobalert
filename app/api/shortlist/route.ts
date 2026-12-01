import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSameOriginRequest, csrfResponse } from "@/lib/csrf";

// /api/shortlist — add/remove an application from the employer shortlist (H2).
// Shortlist rows were written directly from the browser, so any signed-in
// user could shortlist or remove anyone's applications. This route only
// allows the employer who owns the job the application is for, and takes
// employer_id from the session (never from the client).
async function ownApplication(supabase: Awaited<ReturnType<typeof createClient>>, userId: string, applicationId: string) {
  const { data: application, error } = await supabase
    .from("job_applications")
    .select("id,job_id,candidate_id")
    .eq("id", applicationId)
    .maybeSingle();
  if (error || !application) return null;
  const { data: job } = await supabase.from("jobs").select("id,employer_id").eq("id", application.job_id).maybeSingle();
  if (!job || job.employer_id !== userId) return null;
  return application;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return csrfResponse();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const body = await request.json().catch(() => null) as { application_id?: unknown } | null;
  const applicationId = typeof body?.application_id === "string" ? body.application_id : "";
  if (!applicationId) return NextResponse.json({ error: "application_id is required." }, { status: 400 });
  if (!await ownApplication(supabase, user.id, applicationId)) {
    return NextResponse.json({ error: "You do not own this application." }, { status: 403 });
  }
  const { data, error } = await supabase
    .from("employer_shortlists")
    .upsert({ employer_id: user.id, application_id: applicationId }, { onConflict: "employer_id,application_id" })
    .select("employer_id,application_id")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ shortlisted: true, entry: data }, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) return csrfResponse();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const body = await request.json().catch(() => null) as { application_id?: unknown } | null;
  const applicationId = typeof body?.application_id === "string" ? body.application_id : "";
  if (!applicationId) return NextResponse.json({ error: "application_id is required." }, { status: 400 });
  if (!await ownApplication(supabase, user.id, applicationId)) {
    return NextResponse.json({ error: "You do not own this application." }, { status: 403 });
  }
  const { error } = await supabase
    .from("employer_shortlists")
    .delete()
    .eq("employer_id", user.id)
    .eq("application_id", applicationId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ shortlisted: false });
}
