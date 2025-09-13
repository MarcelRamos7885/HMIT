// whisper-test.mjs
import 'dotenv/config';
import OpenAI from 'openai';
import fs from 'node:fs';
import { getAnswer } from './client.mjs'; // ← calls your local LLM server

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function transcribe(path) {
  const resp = await openai.audio.transcriptions.create({
    model: 'whisper-1',
    file: fs.createReadStream(path)
  });
  return resp.text;
}

async function main() {
  const audioPath = process.argv[2] || 'sample.m4a';   // iPhone memo you saved
  const context   = process.argv[3] || '';             // optional: code/text on screen

  if (!fs.existsSync(audioPath)) {
    console.error(`Audio not found at: ${audioPath}`);
    process.exit(1);
  }

  console.log(`→ Transcribing ${audioPath} ...`);
  const transcript = await transcribe(audioPath);
  console.log('Transcript:', transcript);

  console.log('→ Asking local LLM ...');
  const answer = await getAnswer(transcript, context);
  console.log('\nAnswer:\n' + answer);
}

main().catch(err => {
  console.error('Error:', err?.message || err);
  process.exit(1);
});
