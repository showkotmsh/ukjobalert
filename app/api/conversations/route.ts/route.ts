import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSameOriginRequest, csrfResponse } from "@/lib/csrf";

// POST /api/conversations — start (or return) a job conversation (H2).
// Conversations were previously inserted directly from the browser, so
// any signed-in user could open a conversation with any candidate about
// any job. This route only lets the employer who owns the job start one,
// and only with the candidate who actually applied for that job.
export async function POST(request: Request) {
 if (!isSameOriginRequest(request)) return csrfResponse();
 const supabase = createClient();
 const { data: { user } } = await supabase.auth.getUser();
 if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
 const body = await request.json().catch(() => null) as { application_id?: unknown } | null;
 const applicationId = typeof body?.application_id === "string" ? body.application_id : "";
 if (!applicationId) return NextResponse.json({ error: "application_id is required." }, { status: 400 });
 const { data: application, error: applicationError } = await supabase
  .from("job_applications")
  .select("id,job_id,candidate_id")
  .eq("id", applicationId)
  .maybeSingle();
 if (applicationError || !application) return NextResponse.json({ error: "Application not found." }, { status: 404 });
 const { data: job, error: jobError } = await supabase
  .from("jobs")
  .select("id,employer_id")
  .eq("id", application.job_id)
  .maybeSingle();
 if (jobError || !job || job.employer_id !== user.id) {
  return NextResponse.json({ error: "You do not own this job." }, { status: 403 });
 }
 const { data: existing } = await supabase
  .from("job_conversations")
  .select("id,job_id,employer_id,candidate_id")
  .eq("job_id", application.job_id)
  .eq("candidate_id", application.candidate_id)
  .maybeSingle();
 if (existing) return NextResponse.json({ conversation: existing });
 const { data, error } = await supabase
  .from("job_conversations")
  .insert({ job_id: application.job_id, employer_id: user.id, candidate_id: application.candidate_id })
  .select("id,job_id,employer_id,candidate_id")
  .single();
 if (error) return NextResponse.json({ error: error.message }, { status: 500 });
 return NextResponse.json({ conversation: data }, { status: 201 });
}
