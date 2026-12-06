import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  isVerifiedEmployer,
  type CandidateListItem,
  type CandidateProfile,
} from "@/lib/candidate-cv";

/**
 * Candidates list for verified employers only.
 *
 * Anonymous visitors and unverified users get 401/403 and no candidate
 * data at all. Verified employers get name, location, skills, job type
 * sought and experience summary for candidates who have a CV, plus a
 * download link served by /api/candidates/[id]/cv (which re-checks
 * verification). No CV file URLs are exposed here.
 */

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: "Sign in as a verified employer to view candidates." },
      { status: 401 },
    );
  }
  if (!(await isVerifiedEmployer(supabase, user.id))) {
    return NextResponse.json(
      { error: "Candidates are only visible to verified employers." },
      { status: 403 },
    );
  }
  const { data, error } = await supabase
    .from("candidate_profiles")
    .select(
      "id, full_name, location, skills, experience_summary, job_type, cv_file_name, cv_uploaded_at, cv_file_path",
    )
    .not("cv_file_path", "is", null)
    .order("updated_at", { ascending: false });
  if (error) {
    return NextResponse.json(
      { error: "Could not load candidates." },
      { status: 500 },
    );
  }
  const candidates: CandidateListItem[] = ((data ?? []) as CandidateProfile[]).map(
    (profile) => ({
      id: profile.id,
      full_name: profile.full_name,
      location: profile.location,
      skills: profile.skills ?? [],
      experience_summary: profile.experience_summary,
      job_type: profile.job_type,
      cv_file_name: profile.cv_file_name,
      cv_uploaded_at: profile.cv_uploaded_at,
      has_cv: Boolean(profile.cv_file_path),
    }),
  );
  return NextResponse.json({ candidates });
}
