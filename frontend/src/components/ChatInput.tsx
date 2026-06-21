"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSubmit: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSubmit, disabled, placeholder }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  const isEmpty = !message?.trim();

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = message.trim();
    if (!text || disabled || isEmpty) return;
    onSubmit(text);
    setMessage("");
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 128)}px`;
    }
  }, [message]);

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <motion.div
        layout
        className="flex gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 focus-within:border-violet-500/40 focus-within:shadow-glow transition-all"
      >
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder ?? "Type your message…"}
          rows={1}
          disabled={disabled}
          className={cn(
            "min-h-[44px] max-h-32 flex-1 resize-none rounded-xl border-0 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-0 disabled:opacity-50"
          )}
        />
        <Button
          type="submit"
          size="icon"
          disabled={disabled || isEmpty}
          className="h-11 w-11 shrink-0 rounded-xl"
          onClick={handleSubmit}
        >
          <Send className="h-4 w-4" />
        </Button>
      </motion.div>
    </form>
  );
}
