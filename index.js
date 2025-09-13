import 'dotenv/config';
import OpenAI from 'openai';

/** @typedef {{ transcript: string, context?: string }} AskInput */
/** @typedef {{ answer: string }} AskOutput */

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

/**
 * @param {AskInput} params
 * @returns {Promise<AskOutput>}
 */
async function askLLM({ transcript, context = '' }) {
  const SYSTEM = `You are Cheat Assist: concise, coding-aware. Use ONLY the CONTEXT.
If info is missing, say exactly what's missing. Prefer short steps and minimal code.`;

  const res = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.2,
    messages: [
      { role: 'system', content: SYSTEM },
      { role: 'user', content: `CONTEXT:\n${context || '(none)'}\n\nQUESTION:\n${transcript}` }
    ]
  });

  const answer = res.choices?.[0]?.message?.content?.trim() ?? '';
  return { answer };
}

// --- Quick test when run directly (node index.js) ---
if (import.meta.url === `file://${process.argv[1]}`) {
  const { answer } = await askLLM({
    transcript: 'What does this function do?',
    context: "function greet(name){ return 'Hello ' + name; }"
  });
  console.log('Answer:', answer);
}

export { askLLM };
