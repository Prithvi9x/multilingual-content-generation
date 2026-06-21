"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Globe, RotateCcw, Sparkles, ChevronLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { TONES } from "@/constants/tones";
import { SOURCE_OPTIONS, LANGUAGES } from "@/constants/languages";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";
import type { ToneId } from "@/types";
import { useState } from "react";

interface ControlPanelProps {
  onCollapse?: () => void;
}

export function ControlPanel({ onCollapse }: ControlPanelProps) {
  const {
    sessionId,
    sourceLanguage,
    targetLanguage,
    tone,
    cultureAdapt,
    setSourceLanguage,
    setTargetLanguage,
    setTone,
    setCultureAdapt,
    resetSession,
  } = useChatStore();

  const [sourceOpen, setSourceOpen] = useState(false);
  const [targetOpen, setTargetOpen] = useState(false);
  const [hoverTone, setHoverTone] = useState<ToneId | null>(null);

  const sourceDisplay = SOURCE_OPTIONS.find((l) => (sourceLanguage == null ? l.code === "auto" : l.code === sourceLanguage)) ?? SOURCE_OPTIONS[0];
  const targetDisplay = LANGUAGES.find((l) => l.code === targetLanguage) ?? LANGUAGES[0];
  const previewTone = hoverTone ? TONES.find((t) => t.id === hoverTone) : null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass rounded-2xl p-6 shadow-glass-lg w-full max-w-sm flex flex-col gap-6"
    >
      <div className="flex items-center justify-between gap-2 text-white/90">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-violet-400" />
          <span className="font-semibold">Controls</span>
        </div>
        {onCollapse && (
          <>
            <button
              type="button"
              onClick={onCollapse}
              className="md:flex hidden items-center justify-center h-8 w-8 rounded-lg hover:bg-white/10 text-white/70"
              aria-label="Collapse panel"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCollapse}
              className="md:hidden flex items-center justify-center h-8 w-8 rounded-lg hover:bg-white/10 text-white/70"
              aria-label="Close panel"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Source language */}
      <div className="space-y-2">
        <Label>Source language</Label>
        <div className="relative">
          <button
            type="button"
            onClick={() => { setSourceOpen((o) => !o); setTargetOpen(false); }}
            className="w-full flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left text-sm text-white hover:bg-white/10 transition-colors"
          >
            <span className="text-lg">{sourceDisplay.flag}</span>
            <span>{sourceDisplay.name}</span>
          </button>
          <AnimatePresence>
            {sourceOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-1 rounded-xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-xl z-10 max-h-48 overflow-y-auto scrollbar-thin"
              >
                {SOURCE_OPTIONS.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setSourceLanguage(l.code === "auto" ? null : l.code);
                        setSourceOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-2.5 text-sm text-left hover:bg-white/10 transition-colors",
                        (l.code === "auto" ? sourceLanguage == null : l.code === sourceLanguage) && "bg-violet-500/20 text-violet-300"
                      )}
                    >
                      <span className="text-lg">{l.flag}</span>
                      {l.name}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Target language */}
      <div className="space-y-2">
        <Label>Target language</Label>
        <div className="relative">
          <button
            type="button"
            onClick={() => { setTargetOpen((o) => !o); setSourceOpen(false); }}
            className="w-full flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left text-sm text-white hover:bg-white/10 transition-colors"
          >
            <span className="text-lg">{targetDisplay.flag}</span>
            <span>{targetDisplay.name}</span>
          </button>
          <AnimatePresence>
            {targetOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-1 rounded-xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-xl z-10 max-h-48 overflow-y-auto scrollbar-thin"
              >
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      onClick={() => { setTargetLanguage(l.code); setTargetOpen(false); }}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-2.5 text-sm text-left hover:bg-white/10 transition-colors",
                        l.code === targetLanguage && "bg-violet-500/20 text-violet-300"
                      )}
                    >
                      <span className="text-lg">{l.flag}</span>
                      {l.name}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tone grid */}
      <div className="space-y-2">
        <Label>Tone</Label>
        <div className="grid grid-cols-2 gap-2">
          {TONES.map((t) => {
            const Icon = t.icon;
            const isSelected = tone === t.id;
            return (
              <motion.button
                key={t.id}
                type="button"
                onHoverStart={() => setHoverTone(t.id)}
                onHoverEnd={() => setHoverTone(null)}
                onClick={() => setTone(t.id)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "relative flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-all",
                  isSelected
                    ? "border-violet-500/60 bg-violet-500/20 text-white shadow-glow"
                    : "border-white/10 bg-white/5 text-white/90 hover:border-white/20 hover:bg-white/10"
                )}
              >
                <span className={cn("rounded-lg bg-gradient-to-br p-1", t.color)}>
                  <Icon className="h-4 w-4 text-white" />
                </span>
                <span className="truncate font-medium">{t.label}</span>
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence>
          {previewTone && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 italic overflow-hidden"
            >
              {previewTone.preview}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Culture adapt toggle */}
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-violet-400" />
          <span className="text-sm text-white/90">Cultural adaptation</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={cultureAdapt}
          onClick={() => setCultureAdapt(!cultureAdapt)}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors",
            cultureAdapt ? "bg-violet-500" : "bg-white/20"
          )}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow"
            style={{ x: cultureAdapt ? 20 : 0 }}
          />
        </button>
      </div>

      {/* Session & reset */}
      <div className="flex items-center justify-between text-xs text-white/50">
        <span className="truncate max-w-[180px]" title={sessionId}>
          Session: {sessionId.slice(0, 12)}…
        </span>
        <Button variant="ghost" size="sm" onClick={resetSession} className="gap-1">
          <RotateCcw className="h-3.5 w-3.5" />
          New session
        </Button>
      </div>
    </motion.div>
  );
}
