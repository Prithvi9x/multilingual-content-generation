import axios from "axios";
import type { ChatRequestPayload, ChatResponsePayload } from "@/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

export async function sendChat(payload: ChatRequestPayload): Promise<ChatResponsePayload> {
  const { data } = await api.post<ChatResponsePayload>("/chat", payload);
  return data;
}

export async function getTones() {
  const { data } = await api.get<{ supported_tones: string[]; count: number }>("/tones");
  return data;
}

export async function healthCheck() {
  const { data } = await api.get<{ status: string }>("/health");
  return data;
}
