import "server-only";
/**
 * Built-in sample questions for the "Try a sample" demo, used when no API key
 * is configured or the LLM call fails, so the demo always shows something useful.
 */

const bank: { match: RegExp; questions: string[] }[] = [
  {
    match: /front|react|\bui\b|web/i,
    questions: [
      "Walk me through how you'd structure state in a React app that has both server data and form state.",
      "A page feels slow on mobile. How would you find and fix the cause?",
      "How do you make a custom dropdown accessible to keyboard and screen-reader users?",
    ],
  },
  {
    match: /back|node|\bapi\b|server/i,
    questions: [
      "How would you design a REST API for a booking system so double bookings can't happen?",
      "What's your approach to validating and handling errors in a Node.js API?",
      "When would you add caching to an endpoint, and how would you keep it correct?",
    ],
  },
  {
    match: /\b(ai|ml|llm|genai|gen ai|data|machine learning)\b/i,
    questions: [
      "How would you get consistent, machine-readable output from an LLM for use in an app?",
      "Explain how a RAG pipeline works and where it most often goes wrong.",
      "How would you evaluate whether a prompt change actually improved your LLM feature?",
    ],
  },
];

const generic = (role: string) => [
  `What first drew you to working as a ${role}, and what keeps you interested?`,
  `Describe a challenging problem you solved that's relevant to a ${role} role. What was your approach?`,
  `How do you keep your skills current as a ${role}?`,
];

export function sampleQuestions(role: string): string[] {
  return bank.find((b) => b.match.test(role))?.questions ?? generic(role);
}
