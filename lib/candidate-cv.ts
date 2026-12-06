import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Shared rules for candidate CVs.
 *
 * CV files live in the private `candidate-cvs` Supabase Storage bucket
 * (see supabase/migrations/20261206000000_candidate_cvs.sql). The bucket is
 * not public and CV pages are not indexed, so a CV file can only be reached
 * through the app's API routes, which check the requester first.
 */

export const CV_BUCKET = "candidate-cvs";
export const CV_MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
export const CV_MAX_SIZE_LABEL = "5MB";
export const CV_MIME_TYPE = "application/pdf";

export const CV_JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Temporary",
  "Remote",
] as const;

export type CvJobType = (typeof CV_JOB_TYPES)[number];

export interface CandidateProfile {
  id: string;
  user_id: string;
  full_name: string;
  location: string;
  skills: string[];
  experience_summary: string;
  job_type: string;
  cv_file_path: string | null;
  cv_file_name: string | null;
  cv_uploaded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CandidateListItem {
  id: string;
  full_name: string;
  location: string;
  skills: string[];
  experience_summary: string;
  job_type: string;
  cv_file_name: string | null;
  cv_uploaded_at: string | null;
  has_cv: boolean;
}

/** Storage path for a candidate's CV. One file per candidate, so replacing
 * a CV overwrites the same path. */
export function cvStoragePath(userId: string): string {
  return `${userId}/cv.pdf`;
}

/**
 * Whether the user is a verified employer, using the existing employer
 * verification flow: a row in `employer_verifications` with
 * `verification_status` = 'verified'. Anonymous and unverified users
 * are never treated as verified employers.
 */
export async function isVerifiedEmployer(
  supabase: SupabaseClient,
  userId: string,
): Promise<boolean> {
  const { data, error } = await supabase
    .from("employer_verifications")
    .select("id")
    .eq("user_id", userId)
    .eq("verification_status", "verified")
    .limit(1);
  if (error) return false;
  return (data?.length ?? 0) > 0;
}

/** Split a comma-separated skills field into a clean list. */
export function parseSkills(value: string): string[] {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0)
    .slice(0, 30);
}

/** Check the first bytes of a file look like a PDF (%PDF-). */
export async function isPdfFile(file: File): Promise<boolean> {
  if (file.type && file.type !== CV_MIME_TYPE) return false;
  const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  return (
    header.length === 5 &&
    header[0] === 0x25 && // %
    header[1] === 0x50 && // P
    header[2] === 0x44 && // D
    header[3] === 0x46 && // F
    header[4] === 0x2d // -
  );
}
