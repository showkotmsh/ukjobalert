import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getAdminSupabaseClient } from "@/lib/job-media";
import { checkCsrfTokenForRequest } from "@/lib/csrf";
import {
  CV_BUCKET,
  CV_JOB_TYPES,
  CV_MAX_SIZE_BYTES,
  CV_MAX_SIZE_LABEL,
  cvStoragePath,
  isPdfFile,
  parseSkills,
  type CandidateProfile,
} from "@/lib/candidate-cv";

/**
 * The signed-in candidate's own CV profile.
 *
 * GET returns the candidate's profile (or null when they have not set one
 * up yet). POST uploads/replaces their CV PDF (max 5MB, PDF only) together
 * with their profile details. DELETE removes the CV file.
 *
 * CV files are stored in the private `candidate-cvs` bucket and are never
 * served from this route; only verified employers can download a CV, via
 * /api/candidates/[id]/cv.
 */

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to view your CV." }, { status: 401 });
  }
  const { data, error } = await supabase
    .from("candidate_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) {
    return NextResponse.json(
      { error: "Could not load your CV profile." },
      { status: 500 },
    );
  }
  return NextResponse.json({ profile: (data as CandidateProfile | null) ?? null });
}

export async function POST(request: NextRequest) {
  const { error: csrfError } = checkCsrfTokenForRequest(request);
  if (csrfError) {
    return NextResponse.json({ error: "Invalid CSRF token." }, { status: 403 });
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to upload a CV." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const fullName = String(form.get("full_name") ?? "").trim();
  const location = String(form.get("location") ?? "").trim();
  const skills = parseSkills(String(form.get("skills") ?? ""));
  const experienceSummary = String(form.get("experience_summary") ?? "").trim();
  const jobType = String(form.get("job_type") ?? "Full-time").trim();
  const file = form.get("cv");

  if (!fullName) {
    return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
  }
  if (fullName.length > 120 || location.length > 120) {
    return NextResponse.json(
      { error: "Name and location must each be 120 characters or fewer." },
      { status: 400 },
    );
  }
  if (experienceSummary.length > 2000) {
    return NextResponse.json(
      { error: "Experience summary must be 2000 characters or fewer." },
      { status: 400 },
    );
  }
  if (!(CV_JOB_TYPES as readonly string[]).includes(jobType)) {
    return NextResponse.json({ error: "Choose a valid job type." }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("candidate_profiles")
    .select("cv_file_path")
    .eq("user_id", user.id)
    .maybeSingle();
  const hasCv = Boolean(existing?.cv_file_path);
  const hasFile = file instanceof File && file.size > 0;
  if (!hasFile && !hasCv) {
    return NextResponse.json(
      { error: "Upload your CV as a PDF file." },
      { status: 400 },
    );
  }

  let cvFilePath: string | null = existing?.cv_file_path ?? null;
  let cvFileName: string | null = null;
  let cvUploadedAt: string | null = null;
  if (hasFile && file instanceof File) {
    if (file.size > CV_MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: `Your CV must be ${CV_MAX_SIZE_LABEL} or smaller.` },
        { status: 400 },
      );
    }
    if (!(await isPdfFile(file))) {
      return NextResponse.json(
        { error: "Your CV must be a PDF file." },
        { status: 400 },
      );
    }
    const admin = getAdminSupabaseClient();
    const path = cvStoragePath(user.id);
    const { error: uploadError } = await admin.storage
      .from(CV_BUCKET)
      .upload(path, file, {
        contentType: "application/pdf",
        upsert: true,
      });
    if (uploadError) {
      return NextResponse.json(
        { error: "Your CV could not be uploaded. Try again." },
        { status: 500 },
      );
    }
    cvFilePath = path;
    cvFileName = file.name;
    cvUploadedAt = new Date().toISOString();
  }

  const { data, error } = await supabase
    .from("candidate_profiles")
    .upsert(
      {
        user_id: user.id,
        full_name: fullName,
        location,
        skills,
        experience_summary: experienceSummary,
        job_type: jobType,
        ...(cvFilePath
          ? {
              cv_file_path: cvFilePath,
              cv_file_name: cvFileName ?? existing?.cv_file_name ?? "cv.pdf",
              cv_uploaded_at: cvUploadedAt ?? new Date().toISOString(),
            }
          : {}),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    )
    .select("*")
    .single();
  if (error) {
    return NextResponse.json(
      { error: "Your CV profile could not be saved. Try again." },
      { status: 500 },
    );
  }
  return NextResponse.json({ profile: data as CandidateProfile });
}

export async function DELETE(request: NextRequest) {
  const { error: csrfError } = checkCsrfTokenForRequest(request);
  if (csrfError) {
    return NextResponse.json({ error: "Invalid CSRF token." }, { status: 403 });
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to delete your CV." }, { status: 401 });
  }
  const { data: existing } = await supabase
    .from("candidate_profiles")
    .select("cv_file_path")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!existing?.cv_file_path) {
    return NextResponse.json({ error: "You have no CV to delete." }, { status: 400 });
  }
  const admin = getAdminSupabaseClient();
  await admin.storage.from(CV_BUCKET).remove([existing.cv_file_path]);
  const { data, error } = await supabase
    .from("candidate_profiles")
    .update({
      cv_file_path: null,
      cv_file_name: null,
      cv_uploaded_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id)
    .select("*")
    .single();
  if (error) {
    return NextResponse.json(
      { error: "Your CV could not be deleted. Try again." },
      { status: 500 },
    );
  }
  return NextResponse.json({ profile: data as CandidateProfile });
}
