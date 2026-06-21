"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PanelLeftClose, PanelLeft } from "lucide-react";
import { ControlPanel } from "@/components/ControlPanel";
import { Conversation } from "@/components/Conversation";

export default function Home() {
  const [panelOpen, setPanelOpen] = useState(true);

  return (
    <main className="min-h-screen bg-gradient-mesh relative">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-1/2 w-full h-full bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative flex h-screen">
        {/* Left: Control panel - desktop visible, mobile drawer */}
        <AnimatePresence mode="wait">
          {panelOpen ? (
            <motion.aside
              key="panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="hidden md:flex shrink-0 flex-col p-4 overflow-hidden"
            >
              <div className="w-[280px] shrink-0">
                <ControlPanel onCollapse={() => setPanelOpen(false)} />
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>

        {/* Mobile panel overlay */}
        <AnimatePresence>
          {panelOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setPanelOpen(false)}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {panelOpen && (
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 z-50 h-full w-[280px] p-4 md:hidden"
            >
              <ControlPanel onCollapse={() => setPanelOpen(false)} />
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Right: Conversation */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-1 flex flex-col min-w-0 p-4 md:p-6"
        >
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <button
              type="button"
              onClick={() => setPanelOpen((o) => !o)}
              className="md:hidden flex items-center justify-center h-10 w-10 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-white/10"
              aria-label="Toggle panel"
            >
              {panelOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
            </button>
            {!panelOpen && (
              <button
                type="button"
                onClick={() => setPanelOpen(true)}
                className="hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
              >
                <PanelLeft className="h-4 w-4" /> Open controls
              </button>
            )}
          </div>
          <div className="flex-1 min-h-0 flex flex-col">
            <Conversation />
          </div>
        </motion.section>
      </div>
    </main>
  );
}
