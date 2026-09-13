const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";

export function getApiKey(): string {
  return localStorage.getItem('assistant_api_key') || '';
}

export function setApiKey(key: string) {
  localStorage.setItem('assistant_api_key', key);
}

export async function callClaude(system: string, userMsg: string): Promise<string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API key not set. Please add your Anthropic API key in settings.");
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1000,
      system: system,
      messages: [{ role: "user", content: userMsg }]
    })
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => null);
    throw new Error(errData?.error?.message || `API error: ${res.status}`);
  }

  const data = await res.json();
  const textBlock = (data.content || []).find((b: any) => b.type === "text");
  if (!textBlock) throw new Error("Empty response from API");
  return textBlock.text;
}

export function parseJsonArray(raw: string): string[] {
  const clean = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}
