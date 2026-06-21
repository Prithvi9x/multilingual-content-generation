"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCard } from "./MessageCard";
import { ChatInput } from "./ChatInput";
import { useChatStore } from "@/store/useChatStore";
import { sendChat } from "@/lib/api";
import { TONES } from "@/constants/tones";
import { LANGUAGES } from "@/constants/languages";

const SUGGESTIONS = [
  "Translate my blog to Spanish in a persuasive tone",
  "Adapt this email formally for Japan",
  "Rewrite this in a friendly, casual way in French",
  "Summarize in German with an academic tone",
];

export function Conversation() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    sessionId,
    sourceLanguage,
    targetLanguage,
    tone,
    cultureAdapt,
    isLoading,
    error,
    addMessage,
    setLoading,
    setError,
    lastToneSwitch,
    setLastToneSwitch,
    lastTargetLanguage,
    setLastTargetLanguage,
  } = useChatStore();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    addMessage({ role: "user", content });
    setLoading(true);
    setError(null);
    try {
      const { response } = await sendChat({
        session_id: sessionId,
        message: content,
        source_language: sourceLanguage,
        target_language: targetLanguage,
        tone,
      });
      addMessage({
        role: "assistant",
        content: response,
        tone,
        targetLanguage: LANGUAGES.find((l) => l.code === targetLanguage)?.name ?? targetLanguage,
      });
      setLastToneSwitch(null);
      setLastTargetLanguage(targetLanguage);
    } catch (e: unknown) {
      let errMsg = "Something went wrong. Please try again.";
      if (e && typeof e === "object" && "response" in e) {
        const res = (e as { response?: { data?: unknown } }).response;
        if (res && typeof res === "object" && "data" in res) {
          const d = res.data;
          errMsg = typeof d === "string" ? d : (d && typeof d === "object" && "detail" in d ? String((d as { detail: unknown }).detail) : errMsg);
        }
      }
      setError(errMsg);
      addMessage({ role: "assistant", content: "Sorry, I couldn’t process that. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = (messageId: string) => {
    const idx = messages.findIndex((m) => m.id === messageId);
    if (idx <= 0) return;
    const prevUser = messages[idx - 1];
    if (prevUser?.role === "user") handleSend(prevUser.content);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col h-full rounded-2xl glass-strong overflow-hidden"
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {messages.length === 0 && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[280px] text-center px-4"
            >
              <p className="text-lg font-medium text-white/90 mb-2">Start a conversation</p>
              <p className="text-sm text-white/60 mb-6 max-w-md">
                Enter text and we’ll translate and adapt it to your chosen language and tone.
              </p>
              <div className="grid gap-2 w-full max-w-lg">
                {SUGGESTIONS.map((s, i) => (
                  <motion.button
                    key={s}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="text-left rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:border-white/20 transition-colors"
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
          {messages.map((msg, i) => (
            <MessageCard
              key={msg.id}
              message={msg}
              index={i}
              onRegenerate={handleRegenerate}
            />
          ))}
          {lastToneSwitch && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-1"
            >
              <span className="text-xs text-violet-400/90">
                Tone switched to {TONES.find((t) => t.id === lastToneSwitch)?.label ?? lastToneSwitch}
              </span>
            </motion.div>
          )}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 rounded-2xl p-4 mr-8 ml-2 bg-slate-800/40 border border-white/5"
            >
              <div className="h-9 w-9 rounded-xl bg-slate-700/50 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="h-2 w-2 rounded-full bg-violet-400"
                />
              </div>
              <div className="flex gap-1 items-center pt-2">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                    className="h-2 w-2 rounded-full bg-white/60"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {error && (
        <div className="mx-6 mb-2 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm text-red-300">
          {error}
        </div>
      )}
      <div className="p-4 border-t border-white/5">
        <ChatInput
          onSubmit={handleSend}
          disabled={isLoading}
          placeholder="Type your message… (Enter to send)"
        />
      </div>
    </motion.div>
  );
}
