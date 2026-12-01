import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSameOriginRequest, csrfResponse } from "@/lib/csrf";
import { checkRateLimit, rateLimitKey, rateLimitResponse } from "@/lib/rate-limit";

// POST /api/messages — send a message in a job conversation (H2).
// Messages were previously inserted directly from the browser, so any
// signed-in user could message any conversation. This route first checks
// job_conversations for employer_id/candidate_id membership, then inserts
// with sender_id taken from the session (never from the client).
export async function POST(request: Request) {
 if (!isSameOriginRequest(request)) return csrfResponse();
 const supabase = await createClient();
 const { data: { user } } = await supabase.auth.getUser();
 if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
 const limit = checkRateLimit(rateLimitKey(request, "messages:send", user.id), 30, 60_000);
 if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds);
 const body = await request.json().catch(() => null) as { conversation_id?: unknown; message?: unknown } | null;
 const conversationId = typeof body?.conversation_id === "string" ? body.conversation_id : "";
 const message = typeof body?.message === "string" ? body.message.trim() : "";
 if (!conversationId || !message) return NextResponse.json({ error: "conversation_id and message are required." }, { status: 400 });
 if (message.length > 5000) return NextResponse.json({ error: "Message must be 5000 characters or fewer." }, { status: 400 });
 const { data: conversation, error: conversationError } = await supabase
  .from("job_conversations")
  .select("id,employer_id,candidate_id")
  .eq("id", conversationId)
  .maybeSingle();
 if (conversationError || !conversation) return NextResponse.json({ error: "Conversation not found." }, { status: 404 });
 if (conversation.employer_id !== user.id && conversation.candidate_id !== user.id) {
  return NextResponse.json({ error: "You are not a member of this conversation." }, { status: 403 });
 }
 const { data, error } = await supabase
  .from("job_messages")
  .insert({ conversation_id: conversationId, sender_id: user.id, message })
  .select("id,conversation_id,sender_id,message,created_at")
  .single();
 if (error) return NextResponse.json({ error: error.message }, { status: 500 });
 return NextResponse.json({ message: data });
}
