// server.mjs
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import { askLLM } from './index.js'; // non-stream helper you already built

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const MAX_CONTEXT_CHARS = Number(process.env.MAX_CONTEXT_CHARS || 20000);
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const wc = s => (s?.match(/\b[\p{L}\p{N}’'-]+\b/gu) ?? []).length;

app.get('/health', (_req, res) => res.json({ ok: true }));

// --- non-streaming (kept) ---
app.post('/v1/answer', async (req, res) => {
  try {
    const t0 = Date.now();
    let { transcript = '', context = '' } = req.body || {};
    transcript = String(transcript || '').trim();
    context = String(context || '');

    if (!transcript) return res.status(400).json({ error: 'Missing transcript' });

    const trimmedContext = context.slice(0, MAX_CONTEXT_CHARS);
    const { answer } = await askLLM({ transcript, context: trimmedContext });

    const ms = Date.now() - t0;
    console.log(`[LLM] ${new Date().toISOString()} ${ms}ms tx:${transcript.length} cx:${trimmedContext.length} words:${wc(transcript)}`);
    res.json({ answer });
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
});

// --- streaming (SSE) ---
app.post('/v1/answer/stream', async (req, res) => {
  try {
    let { transcript = '', context = '' } = req.body || {};
    transcript = String(transcript || '').trim();
    context = String(context || '');

    if (!transcript) return res.status(400).end('Missing transcript');

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const SYSTEM = 'You are Cheat Assist: concise, coding-aware. Use ONLY the CONTEXT. If missing info, say exactly what is missing.';

    const stream = await client.chat.completions.create({
      model: MODEL,
      temperature: 0.2,
      stream: true,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: `CONTEXT:\n${context.slice(0, MAX_CONTEXT_CHARS) || '(none)'}\n\nQUESTION:\n${transcript}` }
      ]
    });

    for await (const chunk of stream) {
      const delta = chunk?.choices?.[0]?.delta?.content;
      if (delta) res.write(`data: ${JSON.stringify({ token: delta })}\n\n`);
    }
    res.write('event: done\ndata: {}\n\n');
    res.end();
  } catch (e) {
    try { res.write(`event: error\ndata: ${JSON.stringify({ message: String(e) })}\n\n`); } catch {}
    res.end();
  }
});

const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`[LLM] listening on http://localhost:${port}`));
