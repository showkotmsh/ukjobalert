import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSameOriginRequest, csrfResponse } from "@/lib/csrf";

// POST /api/account/work-photos — server-side work photo upload.
// The browser previously uploaded straight to the profile-media bucket
// after only checking file.type, which is attacker-controlled. This route
// validates the file server-side with the same magic-bytes checks as
// lib/job-media.ts validateJobMedia (JPEG/PNG/WebP only, 5 MB max) and
// stores it under the signed-in user's own folder. DELETE removes a work
// photo only when its path belongs to the signed-in user.
const ALLOWED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function detectImageType(bytes: Uint8Array): keyof typeof ALLOWED_TYPES | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
  return null;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return csrfResponse();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  if (file.size > MAX_FILE_SIZE) return NextResponse.json({ error: "Work photo must be 5 MB or smaller." }, { status: 400 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const detected = detectImageType(bytes);
  if (!detected || file.type !== detected) {
    return NextResponse.json({ error: "Only real JPEG, PNG or WebP images are allowed." }, { status: 400 });
  }
  const ext = ALLOWED_TYPES[detected];
  const path = `${user.id}/work/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("profile-media").upload(path, bytes, {
    contentType: detected,
    upsert: false,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ path });
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) return csrfResponse();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const body = await request.json().catch(() => null) as { path?: string } | null;
  const path = body?.path;
  if (typeof path !== "string" || !path.startsWith(`${user.id}/`)) {
    return NextResponse.json({ error: "You can only remove your own work photos." }, { status: 403 });
  }
  const { error } = await supabase.storage.from("profile-media").remove([path]);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
