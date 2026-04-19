export type ChatResponse = {
  status: "answer" | "refusal" | "needs_scope";
  answer: string;
  source_label: string;
  source_url: string;
  last_updated_from_sources: string;
};

/** In dev, default to same-origin so LAN/mobile clients work when Vite proxies /api to the backend. */
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  (import.meta.env.DEV ? "" : "http://localhost:8000");

export async function askQuestion(question: string): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question })
  });

  if (!response.ok) {
    throw new Error("Failed to fetch answer from backend.");
  }

  return response.json() as Promise<ChatResponse>;
}

