import type { Question, Result } from "@/types/quiz";
const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    cache: "no-store",
  });
  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : null;
  if (!response.ok)
    throw new Error(
      body?.message ||
        `API tidak dapat dijangkau (${response.status}). Periksa NEXT_PUBLIC_API_URL.`,
    );
  if (!body) throw new Error("Server API mengirim respons yang bukan JSON.");
  return body;
}
export const getQuestions = () =>
  request<{ questions: Question[] }>("/questions");
export const getResult = (answers: number[]) =>
  request<Result>("/quiz/result", {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
