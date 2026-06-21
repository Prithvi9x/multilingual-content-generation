import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatMessage } from "@/types";
import type { ToneId } from "@/types";

const SESSION_KEY = "mccg-session-id";

function generateSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface ChatState {
  sessionId: string;
  messages: ChatMessage[];
  sourceLanguage: string | null;
  targetLanguage: string;
  tone: ToneId;
  cultureAdapt: boolean;
  isLoading: boolean;
  error: string | null;
  lastToneSwitch: ToneId | null;
  lastTargetLanguage: string | null;
  setSessionId: (id: string) => void;
  resetSession: () => void;
  setSourceLanguage: (code: string | null) => void;
  setTargetLanguage: (code: string) => void;
  setTone: (tone: ToneId) => void;
  setCultureAdapt: (v: boolean) => void;
  addMessage: (msg: Omit<ChatMessage, "id" | "timestamp">) => void;
  setLoading: (v: boolean) => void;
  setError: (err: string | null) => void;
  setLastToneSwitch: (tone: ToneId | null) => void;
  setLastTargetLanguage: (lang: string | null) => void;
  getPersistedSessionId: () => string;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      sessionId: generateSessionId(),
      messages: [],
      sourceLanguage: null,
      targetLanguage: "en",
      tone: "friendly",
      cultureAdapt: true,
      isLoading: false,
      error: null,
      lastToneSwitch: null,
      lastTargetLanguage: null,
      setSessionId: (id) => {
        set({ sessionId: id });
        if (typeof window !== "undefined") localStorage.setItem(SESSION_KEY, id);
      },
      resetSession: () => {
        const newId = generateSessionId();
        set({ sessionId: newId, messages: [], error: null });
        if (typeof window !== "undefined") localStorage.setItem(SESSION_KEY, newId);
      },
      setSourceLanguage: (code) => set({ sourceLanguage: !code || code === "auto" ? null : code }),
      setTargetLanguage: (code) => set({ targetLanguage: code }),
      setTone: (tone) => set({ tone, lastToneSwitch: tone }),
      setCultureAdapt: (v) => set({ cultureAdapt: v }),
      addMessage: (msg) =>
        set((s) => ({
          messages: [
            ...s.messages,
            {
              ...msg,
              id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
              timestamp: new Date(),
            },
          ],
        })),
      setLoading: (v) => set((s) => ({ isLoading: v, ...(v ? { error: null } : {}) })),
      setError: (err) => set({ error: err }),
      setLastToneSwitch: (tone) => set({ lastToneSwitch: tone }),
      setLastTargetLanguage: (lang) => set({ lastTargetLanguage: lang }),
      getPersistedSessionId: () => {
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem(SESSION_KEY);
          if (stored) return stored;
        }
        const newId = generateSessionId();
        set({ sessionId: newId });
        if (typeof window !== "undefined") localStorage.setItem(SESSION_KEY, newId);
        return newId;
      },
    }),
    {
      name: "mccg-chat",
      partialize: (s) => ({
        sessionId: s.sessionId,
        sourceLanguage: s.sourceLanguage,
        targetLanguage: s.targetLanguage,
        tone: s.tone,
        cultureAdapt: s.cultureAdapt,
      }),
    }
  )
);
