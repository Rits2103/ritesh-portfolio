/**
 * POST /api/chat: "Ask Ritesh" assistant.
 *
 * Body: { messages: { role: "user" | "assistant"; content: string }[] }
 * Response: streamed plain text (text/plain; charset=utf-8).
 *
 * Security:
 *  - The Gemini key (GEMINI_API_KEY) is read from process.env only (see lib/ai/client.ts).
 *  - Input is validated and capped; history is trimmed server-side.
 *  - Per-IP rate limiting.
 *  - Any failure returns a friendly fallback message with Ritesh's email.
 */
import { ApiError, FinishReason } from "@google/genai";
import { profile } from "@/data/profile";
import { getClient, hasApiKey, withModelFallback } from "@/lib/ai/client";
import { buildSystemPrompt } from "@/lib/ai/systemPrompt";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MESSAGES = 12; // most recent turns kept
const MAX_CHARS = 1000; // per message
const FALLBACK = profile.chat.fallback;

// 8 messages per minute and 60 per day, per IP.
const limit = createRateLimiter([
  { limit: 8, ms: 60_000 },
  { limit: 60, ms: 86_400_000 },
]);

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  // Only the most recent turns are used, so don't validate an arbitrarily long history.
  const raw = (body as { messages: unknown[] }).messages.slice(-MAX_MESSAGES * 2);
  const msgs: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (text) msgs.push({ role, content: text });
  }
  const recent = msgs.slice(-MAX_MESSAGES);
  // The API requires the conversation to start with a user turn and we must end on one.
  while (recent.length && recent[0].role !== "user") recent.shift();
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

function text(body: string, status = 200, headers: Record<string, string> = {}) {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", ...headers } });
}

export async function POST(req: Request) {
  const rl = limit(clientIp(req));
  if (!rl.ok) {
    return text(
      `You've asked a lot of questions in a short time. Please try again in a bit, or email Ritesh at ${profile.links.email}.`,
      429,
      { "Retry-After": String(rl.retryAfter) },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return text("Invalid request.", 400);
  }
  const messages = parseMessages(body);
  if (!messages) return text("Invalid request.", 400);

  if (!hasApiKey()) return text(FALLBACK, 503);

  const encoder = new TextEncoder();
  const abort = new AbortController();
  const REFUSAL = `I can't help with that one. For anything about Ritesh, feel free to email him at ${profile.links.email}.`;

  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      let finishReason: FinishReason | undefined;
      try {
        // Opening the stream is retried on the fallback model if the main one is overloaded.
        const stream = await withModelFallback((model) =>
          getClient().models.generateContentStream({
            model,
            // Gemini calls the assistant role "model".
            contents: messages.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            config: {
              systemInstruction: buildSystemPrompt(),
              maxOutputTokens: 2048, // includes any thinking tokens; replies themselves are short
              abortSignal: abort.signal,
              // Streaming replies can take a while to finish, so allow longer than the
              // client's 15s default (which would cut an answer off mid-stream).
              httpOptions: {
                timeout: 45_000,
                retryOptions: { attempts: 2, initialDelay: 1, maxDelay: 2, httpStatusCodes: [500, 502, 503, 504] },
              },
            },
          }),
        );
        for await (const chunk of stream) {
          const piece = chunk.text;
          if (piece) {
            sent = true;
            controller.enqueue(encoder.encode(piece));
          }
          finishReason = chunk.candidates?.[0]?.finishReason ?? finishReason;
        }
        if (!sent) {
          const blocked = finishReason === FinishReason.SAFETY || finishReason === FinishReason.PROHIBITED_CONTENT;
          controller.enqueue(encoder.encode(blocked ? REFUSAL : FALLBACK));
        }
      } catch (err) {
        if (err instanceof ApiError) {
          console.error(`[chat] Gemini API error ${err.status}: ${err.message}`);
        } else {
          console.error("[chat] stream failed:", err);
        }
        controller.enqueue(encoder.encode(sent ? `\n\n(Connection interrupted. ${FALLBACK})` : FALLBACK));
      } finally {
        controller.close();
      }
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
