"use client";

import React from "react";
import { motion } from "framer-motion";
import { StoryVisualKey } from "@/types/learning";

/**
 * Clean editorial stationery-style scene illustrations for Level 3 stories.
 * Zero text overlays on top of the visual stage (PRD 4.2 & 5.2).
 */
export function StoryIllustration({
  visualKey,
  sceneProgress = 0,
}: {
  visualKey: StoryVisualKey;
  sceneProgress?: number;
}) {
  return (
    <motion.div
      key={`${visualKey}-${sceneProgress}`}
      initial={{ opacity: 0.35, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="w-full h-[185px] rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex items-center justify-center"
    >
      {visualKey === "morning-room" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Window & morning sun */}
          <rect x="40" y="24" width="110" height="90" rx="6" fill="#FAF8F5" stroke="#D6CFC2" strokeWidth="2" />
          <line x1="95" y1="24" x2="95" y2="114" stroke="#D6CFC2" strokeWidth="1.5" />
          <circle cx="118" cy="54" r="16" fill="#E9B44C" />
          {/* Desk & coffee mug */}
          <rect x="0" y="132" width="360" height="48" fill="#E5DFD3" />
          <rect x="210" y="108" width="24" height="24" rx="4" fill="#2B4C7E" />
          <path d="M234 114 C242 114 242 126 234 126" fill="none" stroke="#2B4C7E" strokeWidth="2.5" />
          {/* Character Kenji silhouette */}
          <circle cx="282" cy="74" r="18" fill="#292524" />
          <path d="M258 132 C258 104 306 104 306 132 Z" fill="#2B4C7E" />
        </svg>
      )}

      {visualKey === "station-gate" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Station roof & clock */}
          <rect x="24" y="20" width="312" height="22" rx="4" fill="#2B4C7E" />
          <circle cx="180" cy="64" r="16" fill="#FFFFFF" stroke="#2B4C7E" strokeWidth="2.5" />
          <line x1="180" y1="64" x2="180" y2="54" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
          <line x1="180" y1="64" x2="188" y2="66" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
          {/* Ticket gates */}
          <rect x="64" y="104" width="32" height="52" rx="4" fill="#D6CFC2" stroke="#A8A29E" strokeWidth="1.5" />
          <rect x="132" y="104" width="32" height="52" rx="4" fill="#D6CFC2" stroke="#A8A29E" strokeWidth="1.5" />
          {/* Ticket machine */}
          <rect x="246" y="76" width="54" height="80" rx="6" fill="#FFFFFF" stroke="#2B4C7E" strokeWidth="2" />
          <rect x="256" y="88" width="34" height="22" rx="3" fill="#E9EFF7" />
          <rect x="260" y="124" width="26" height="8" rx="2" fill="#2E7D32" />
          {/* Floor */}
          <rect x="0" y="156" width="360" height="24" fill="#E5DFD3" />
        </svg>
      )}

      {visualKey === "konbini-counter" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Shelves */}
          <rect x="36" y="30" width="120" height="82" rx="6" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="2" />
          <line x1="36" y1="58" x2="156" y2="58" stroke="#D6CFC2" strokeWidth="1.5" />
          <line x1="36" y1="84" x2="156" y2="84" stroke="#D6CFC2" strokeWidth="1.5" />
          {/* Cold water bottles */}
          <rect x="52" y="38" width="12" height="18" rx="3" fill="#5E8CEB" />
          <rect x="70" y="38" width="12" height="18" rx="3" fill="#5E8CEB" />
          <rect x="88" y="38" width="12" height="18" rx="3" fill="#2B4C7E" />
          {/* Counter */}
          <rect x="176" y="114" width="152" height="46" rx="4" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="2" />
          <rect x="234" y="92" width="32" height="22" rx="3" fill="#292524" />
          <rect x="0" y="160" width="360" height="20" fill="#E5DFD3" />
        </svg>
      )}

      {(visualKey === "cafe-table" || visualKey === "park-evening") && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Train arriving in background */}
          <motion.g
            initial={{ x: -50 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <rect x="44" y="42" width="210" height="54" rx="10" fill="#FFFFFF" stroke="#2B4C7E" strokeWidth="2.5" />
            <rect x="44" y="70" width="210" height="10" fill="#2B4C7E" />
            <rect x="64" y="52" width="32" height="14" rx="3" fill="#E9EFF7" />
            <rect x="108" y="52" width="32" height="14" rx="3" fill="#E9EFF7" />
            <rect x="152" y="52" width="32" height="14" rx="3" fill="#E9EFF7" />
            <rect x="196" y="52" width="36" height="14" rx="3" fill="#E9EFF7" />
          </motion.g>
          {/* Platform & two friends */}
          <rect x="0" y="128" width="360" height="52" fill="#E5DFD3" />
          <circle cx="272" cy="86" r="14" fill="#292524" />
          <path d="M254 128 C254 106 290 106 290 128 Z" fill="#2B4C7E" />
          <circle cx="314" cy="90" r="13" fill="#57534E" />
          <path d="M298 128 C298 108 330 108 330 128 Z" fill="#2E7D32" />
        </svg>
      )}

      {visualKey === "ramen-shop" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Noren curtains */}
          <rect x="44" y="16" width="60" height="44" rx="4" fill="#B91C1C" />
          <rect x="112" y="16" width="60" height="44" rx="4" fill="#2B4C7E" />
          <rect x="180" y="16" width="60" height="44" rx="4" fill="#B91C1C" />
          <rect x="248" y="16" width="68" height="44" rx="4" fill="#2B4C7E" />
          {/* Counter & warm ramen bowl */}
          <rect x="0" y="124" width="360" height="56" fill="#E5DFD3" />
          <path d="M132 104 Q180 144 228 104 Z" fill="#FFFFFF" stroke="#2B4C7E" strokeWidth="2.5" />
          <rect x="150" y="122" width="60" height="8" rx="3" fill="#2B4C7E" />
          {/* Steam lines */}
          <path d="M164 88 Q158 76 166 66" fill="none" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
          <path d="M182 86 Q188 74 180 64" fill="none" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
          <path d="M200 88 Q194 76 202 66" fill="none" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
          {/* Chopsticks */}
          <line x1="234" y1="112" x2="296" y2="118" stroke="#854D0E" strokeWidth="3" strokeLinecap="round" />
          <line x1="234" y1="118" x2="296" y2="122" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {visualKey === "clinic-desk" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Clinic wall badge */}
          <rect x="44" y="26" width="88" height="62" rx="8" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="2" />
          <rect x="82" y="42" width="12" height="30" rx="2" fill="#2E7D32" />
          <rect x="73" y="51" width="30" height="12" rx="2" fill="#2E7D32" />
          {/* Desk & medicine bag */}
          <rect x="0" y="126" width="360" height="54" fill="#E5DFD3" />
          <rect x="194" y="96" width="84" height="30" rx="4" fill="#FFFFFF" stroke="#2B4C7E" strokeWidth="2" />
          <rect x="206" y="82" width="44" height="36" rx="5" fill="#E9EFF7" stroke="#2B4C7E" strokeWidth="1.5" />
          {/* Thermometer / clipboard */}
          <rect x="148" y="88" width="32" height="38" rx="4" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="2" />
          <line x1="156" y1="100" x2="172" y2="100" stroke="#2B4C7E" strokeWidth="2" />
          <line x1="156" y1="108" x2="170" y2="108" stroke="#A8A29E" strokeWidth="2" />
        </svg>
      )}

      {visualKey === "shrine-gate" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Distant hill */}
          <path d="M0 140 Q95 86 190 128 T360 120 L360 180 L0 180 Z" fill="#E5DFD3" />
          {/* Torii gate */}
          <rect x="108" y="34" width="144" height="12" rx="4" fill="#B91C1C" />
          <rect x="122" y="54" width="116" height="9" rx="2" fill="#B91C1C" />
          <rect x="132" y="42" width="12" height="106" fill="#B91C1C" />
          <rect x="216" y="42" width="12" height="106" fill="#B91C1C" />
          {/* Stone path */}
          <polygon points="150,148 210,148 242,180 118,180" fill="#D6CFC2" />
        </svg>
      )}

      {visualKey === "office-interview" && (
        <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="180" fill="#F1EDE4" />
          {/* Window */}
          <rect x="220" y="24" width="96" height="72" rx="6" fill="#FAF8F5" stroke="#D6CFC2" strokeWidth="2" />
          <line x1="268" y1="24" x2="268" y2="96" stroke="#D6CFC2" strokeWidth="1.5" />
          {/* Meeting table & resume sheet */}
          <rect x="0" y="128" width="360" height="52" fill="#E5DFD3" />
          <rect x="70" y="114" width="220" height="14" rx="4" fill="#FFFFFF" stroke="#D6CFC2" strokeWidth="2" />
          <rect x="148" y="102" width="44" height="12" rx="2" fill="#E9EFF7" stroke="#2B4C7E" strokeWidth="1.5" />
          {/* Interviewer & applicant */}
          <circle cx="96" cy="76" r="16" fill="#292524" />
          <path d="M74 114 C74 96 118 96 118 114 Z" fill="#2B4C7E" />
          <circle cx="246" cy="80" r="15" fill="#57534E" />
          <path d="M226 114 C226 98 266 98 266 114 Z" fill="#2E7D32" />
        </svg>
      )}
    </motion.div>
  );
}
