import "server-only";
/**
 * Server-only Google Gemini client (@google/genai). The API key is read from
 * process.env on the server and is never sent to the browser ("server-only"
 * makes the build fail if a client component ever imports this file).
 */
import { ApiError, GoogleGenAI } from "@google/genai";

/**
 * Default: gemini-3.5-flash-lite, a stable model on the Gemini API free tier,
 * and Google's fastest, lowest-cost 3.5 model. Override with GEMINI_MODEL.
 */
export const MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

/**
 * Used when the main model is overloaded (503) or erroring. Also a stable
 * free-tier model. Override with GEMINI_FALLBACK_MODEL; set it equal to
 * GEMINI_MODEL to disable the fallback.
 */
export const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL?.trim() || "gemini-3.1-flash-lite";

export function hasApiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

let client: GoogleGenAI | null = null;
export function getClient(): GoogleGenAI {
  client ??= new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      // Keep visitors' wait short: 15s per request, one quick retry on transient server errors.
      timeout: 15_000,
      retryOptions: { attempts: 2, initialDelay: 1, maxDelay: 2, httpStatusCodes: [500, 502, 503, 504] },
    },
  });
  return client;
}

/** Errors worth retrying on another model: overload, server errors and timeouts. */
function isTransient(err: unknown): boolean {
  if (err instanceof ApiError) return [429, 500, 502, 503, 504].includes(err.status);
  return err instanceof Error && (err.name === "AbortError" || err.name === "TimeoutError");
}

/**
 * Runs `call` with the main model; if it fails with a transient error, tries the
 * fallback model once. Non-transient errors (bad key, bad request) are rethrown.
 */
export async function withModelFallback<T>(call: (model: string) => Promise<T>): Promise<T> {
  try {
    return await call(MODEL);
  } catch (err) {
    if (!isTransient(err) || FALLBACK_MODEL === MODEL) throw err;
    console.warn(
      `[ai] ${MODEL} unavailable (${err instanceof ApiError ? err.status : (err as Error).name}); trying ${FALLBACK_MODEL}`,
    );
    return call(FALLBACK_MODEL);
  }
}
