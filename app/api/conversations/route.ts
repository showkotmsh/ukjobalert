import { NextResponse } from "next/server";

import { csrfResponse, isSameOriginRequest } from "@/lib/csrf";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return csrfResponse();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const applicationId = typeof body?.application_id === "string" ? body.application_id : "";
  if (!applicationId) {
    return NextResponse.json({ error: "application_id is required" }, { status: 400 });
  }

  const { data: application, error: appError } = await supabase
    .from("job_applications")
    .select("id,job_id,candidate_id")
    .eq("id", applicationId)
    .single();
  if (appError || !application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id,employer_id")
    .eq("id", application.job_id)
    .single();
  if (jobError || !job || job.employer_id !== user.id) {
    return NextResponse.json({ error: "Only the employer who posted this job can message" }, { status: 403 });
  }

  const { data: existing } = await supabase
    .from("job_conversations")
    .select("id")
    .eq("job_id", application.job_id)
    .eq("candidate_id", application.candidate_id)
    .maybeSingle();
  if (existing) return NextResponse.json({ conversation: existing });

  const { data, error } = await supabase
    .from("job_conversations")
    .insert({ job_id: application.job_id, employer_id: user.id, candidate_id: application.candidate_id })
    .select("id,job_id,employer_id,candidate_id,created_at")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ conversation: data }, { status: 201 });
}
