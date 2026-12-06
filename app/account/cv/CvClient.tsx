"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CV_JOB_TYPES,
  CV_MAX_SIZE_BYTES,
  CV_MAX_SIZE_LABEL,
  type CandidateProfile,
} from "@/lib/candidate-cv";

const BRAND_RED = "#C8102E";

/**
 * CV upload form for a signed-in job seeker, shown at /account/cv.
 * The candidate can fill in their profile details and upload a CV as a
 * PDF (max 5MB), replace it by uploading a new file, or delete it.
 * Only verified employers can see the CV; this page says so plainly.
 */
export default function CvClient() {
  const router = useRouter();
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [fullName, setFullName] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [experienceSummary, setExperienceSummary] = useState("");
  const [jobType, setJobType] = useState<string>("Full-time");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/account/cv");
        if (res.status === 401) {
          router.push("/auth/sign-in?next=/account/cv");
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Could not load your CV.");
        if (cancelled) return;
        const p = data.profile as CandidateProfile | null;
        setProfile(p);
        if (p) {
          setFullName(p.full_name);
          setLocation(p.location);
          setSkills((p.skills ?? []).join(", "));
          setExperienceSummary(p.experience_summary);
          setJobType(p.job_type);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load your CV.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function getCsrfToken(): Promise<string> {
    const res = await fetch("/api/csrf-token");
    const data = await res.json().catch(() => ({}));
    return data.csrfToken ?? "";
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!fullName.trim()) {
      setError("Enter your full name.");
      return;
    }
    if (file) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setError("Your CV must be a PDF file.");
        return;
      }
      if (file.size > CV_MAX_SIZE_BYTES) {
        setError(`Your CV must be ${CV_MAX_SIZE_LABEL} or smaller.`);
        return;
      }
    }
    if (!file && !profile?.cv_file_path) {
      setError("Choose a PDF file to upload as your CV.");
      return;
    }
    setSaving(true);
    try {
      const form = new FormData();
      form.append("full_name", fullName.trim());
      form.append("location", location.trim());
      form.append("skills", skills);
      form.append("experience_summary", experienceSummary.trim());
      form.append("job_type", jobType);
      if (file) form.append("cv", file);
      const res = await fetch("/api/account/cv", {
        method: "POST",
        headers: { "x-csrf-token": await getCsrfToken() },
        body: form,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your CV could not be saved.");
      setProfile(data.profile as CandidateProfile);
      setFile(null);
      setMessage(
        file ? "Your CV has been uploaded." : "Your profile details have been saved.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your CV could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!profile?.cv_file_path) return;
    if (!window.confirm("Delete your CV? Verified employers will no longer be able to download it.")) return;
    setError("");
    setMessage("");
    setDeleting(true);
    try {
      const res = await fetch("/api/account/cv", {
        method: "DELETE",
        headers: { "x-csrf-token": await getCsrfToken() },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your CV could not be deleted.");
      setProfile(data.profile as CandidateProfile);
      setMessage("Your CV has been deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your CV could not be deleted.");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "48px 0", textAlign: "center", color: "#6b7280" }}>
        Loading your CV…
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 8px", color: "#111827" }}>
        My CV
      </h1>
      <p style={{ color: "#6b7280", margin: "0 0 8px", lineHeight: 1.6 }}>
        Upload your CV as a PDF (max {CV_MAX_SIZE_LABEL}) and add a few details
        about the work you are looking for. Only verified employers can see
        your CV — it is not shown to the public and is not listed by search engines.
      </p>
      <p style={{ margin: "0 0 24px" }}>
        <Link href="/account" style={{ color: BRAND_RED, fontWeight: 600 }}>
          ← Back to my account
        </Link>
      </p>

      {profile?.cv_file_path && (
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            background: "#f9fafb",
          }}
        >
          <p style={{ margin: "0 0 4px", fontWeight: 700, color: "#111827" }}>
            Current CV: {profile.cv_file_name ?? "cv.pdf"}
          </p>
          <p style={{ margin: 0, color: "#6b7280", fontSize: 14 }}>
            {profile.cv_uploaded_at
              ? `Uploaded on ${new Date(profile.cv_uploaded_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.`
              : "Uploaded."}{" "}
            Upload a new file below to replace it, or delete it.
          </p>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            style={{
              marginTop: 12,
              padding: "8px 14px",
              borderRadius: 8,
              border: "1px solid #fecaca",
              background: "#fff",
              color: BRAND_RED,
              fontWeight: 700,
              cursor: deleting ? "not-allowed" : "pointer",
            }}
          >
            {deleting ? "Deleting…" : "Delete my CV"}
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16, maxWidth: 640 }}>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          Full name
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            maxLength={120}
            placeholder="e.g. Alex Morgan"
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          />
        </label>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          Location
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            maxLength={120}
            placeholder="e.g. Manchester"
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          />
        </label>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          Skills (comma separated)
          <input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. Customer service, Excel, First aid"
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          />
        </label>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          Job type sought
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          >
            {CV_JOB_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          Experience summary
          <textarea
            value={experienceSummary}
            onChange={(e) => setExperienceSummary(e.target.value)}
            maxLength={2000}
            rows={4}
            placeholder="A short summary of your experience, e.g. 3 years in retail customer service."
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          />
        </label>
        <label style={{ display: "grid", gap: 6, fontWeight: 600, color: "#111827" }}>
          CV file (PDF, max {CV_MAX_SIZE_LABEL})
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", font: "inherit" }}
          />
          {file && (
            <span style={{ fontWeight: 400, color: "#374151", fontSize: 14 }}>
              Selected: {file.name} ({Math.round(file.size / 1024)} KB)
            </span>
          )}
        </label>
        {error && (
          <p role="alert" style={{ margin: 0, color: BRAND_RED, fontWeight: 600 }}>
            {error}
          </p>
        )}
        {message && (
          <p role="status" style={{ margin: 0, color: "#15803d", fontWeight: 600 }}>
            {message}
          </p>
        )}
        <div>
          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "12px 20px",
              borderRadius: 8,
              border: "none",
              background: BRAND_RED,
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              cursor: saving ? "not-allowed" : "pointer",
            }}
          >
            {saving ? "Saving…" : profile?.cv_file_path ? "Save changes" : "Upload my CV"}
          </button>
        </div>
      </form>
    </div>
  );
}
