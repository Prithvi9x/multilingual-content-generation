export type ToneId =
  | "formal"
  | "casual"
  | "friendly"
  | "sarcastic"
  | "funny"
  | "persuasive"
  | "academic"
  | "professional"
  | "empathetic"
  | "motivational"
  | "authoritative"
  | "minimalist"
  | "dramatic"
  | "storytelling";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  tone?: ToneId;
  targetLanguage?: string;
}

export interface ChatRequestPayload {
  session_id: string;
  message: string;
  source_language: string | null;
  target_language: string;
  tone: string;
}

export interface ChatResponsePayload {
  response: string;
}

export interface LanguageOption {
  code: string;
  name: string;
  flag: string; // emoji or icon name
}
