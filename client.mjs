// client.mjs
export async function getAnswer(transcript, context = '') {
  const r = await fetch('http://localhost:7070/v1/answer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transcript, context })
  });
  if (!r.ok) throw new Error(`LLM server ${r.status}: ${await r.text()}`);
  const { answer } = await r.json();
  return answer;
}
