"use client";

import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Copy, RefreshCw, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";
import { TONES } from "@/constants/tones";
import { useState } from "react";

interface MessageCardProps {
  message: ChatMessage;
  index: number;
  onRegenerate?: (messageId: string) => void;
  onCopy?: (text: string) => void;
}

export function MessageCard({ message, index, onRegenerate, onCopy }: MessageCardProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    if (onCopy) onCopy(message.content);
    else navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
      className={cn(
        "group flex gap-3 rounded-2xl p-4 transition-shadow hover:shadow-glow",
        isUser
          ? "ml-8 mr-2 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 border border-violet-500/20"
          : "mr-8 ml-2 bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-white/5"
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
          isUser ? "bg-violet-500/30" : "bg-slate-700/50"
        )}
      >
        {isUser ? <User className="h-4 w-4 text-violet-300" /> : <Bot className="h-4 w-4 text-slate-300" />}
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-white/60">{time}</span>
          {message.tone && (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/80">
              {TONES.find((t) => t.id === message.tone)?.label ?? message.tone}
            </span>
          )}
        </div>
        <div className={cn("prose prose-invert prose-sm max-w-none", isUser ? "text-white/95" : "text-white/90")}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )}
        </div>
        {message.targetLanguage && !isUser && (
          <p className="text-xs text-white/50">Adapted for {message.targetLanguage}</p>
        )}
        <div className="flex gap-1 pt-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy} title="Copy">
            <Copy className="h-3.5 w-3.5" />
          </Button>
          {!isUser && onRegenerate && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onRegenerate(message.id)} title="Regenerate">
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
      {copied && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute right-2 top-2 text-xs text-green-400"
        >
          Copied
        </motion.span>
      )}
    </motion.div>
  );
}
