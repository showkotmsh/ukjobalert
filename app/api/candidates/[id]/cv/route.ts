import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getAdminSupabaseClient } from "@/lib/job-media";
import { CV_BUCKET, isVerifiedEmployer } from "@/lib/candidate-cv";

/**
 * Download a candidate's CV, for verified employers only.
 *
 * The file lives in the private `candidate-cvs` bucket, so it cannot be
 * reached directly. This route re-checks that the signed-in user is a
 * verified employer, then streams the file back as a PDF download with
 * no-store / noindex headers. Anonymous and unverified users get 401/403
 * and no file bytes.
 */

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: "Sign in as a verified employer to download a CV." },
      { status: 401 },
    );
  }
  if (!(await isVerifiedEmployer(supabase, user.id))) {
    return NextResponse.json(
      { error: "CVs are only available to verified employers." },
      { status: 403 },
    );
  }
  const { data: profile, error } = await supabase
    .from("candidate_profiles")
    .select("cv_file_path, cv_file_name")
    .eq("id", id)
    .maybeSingle();
  if (error || !profile?.cv_file_path) {
    return NextResponse.json({ error: "CV not found." }, { status: 404 });
  }
  const admin = getAdminSupabaseClient();
  const { data: file, error: downloadError } = await admin.storage
    .from(CV_BUCKET)
    .download(profile.cv_file_path);
  if (downloadError || !file) {
    return NextResponse.json({ error: "CV not found." }, { status: 404 });
  }
  const fileName = profile.cv_file_name ?? "cv.pdf";
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "Cache-Control": "no-store, private",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
