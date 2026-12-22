'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';

export interface HowToPlayStep {
  title: string;
  desc: string;
}

interface GameHowToPlayProps {
  title: string;
  subtitle?: string;
  accent?: 'purple' | 'red' | 'orange' | 'pink' | 'amber';
  steps: HowToPlayStep[];
  tip?: string;
}

const ACCENT_STYLES = {
  purple: {
    wrapper: 'from-purple-950/35 to-game-card/80 border-purple-500/30',
    heading: 'text-purple-300',
    badge: 'bg-purple-600/35 text-purple-200 border-purple-400/30',
    tip: 'bg-purple-500/10 border-purple-500/25 text-purple-200',
  },
  red: {
    wrapper: 'from-red-950/35 to-game-card/80 border-red-500/30',
    heading: 'text-red-300',
    badge: 'bg-red-600/35 text-red-200 border-red-400/30',
    tip: 'bg-red-500/10 border-red-500/25 text-red-200',
  },
  orange: {
    wrapper: 'from-orange-950/35 to-game-card/80 border-orange-500/30',
    heading: 'text-orange-300',
    badge: 'bg-orange-600/35 text-orange-200 border-orange-400/30',
    tip: 'bg-orange-500/10 border-orange-500/25 text-orange-200',
  },
  pink: {
    wrapper: 'from-pink-950/35 to-game-card/80 border-pink-500/30',
    heading: 'text-pink-300',
    badge: 'bg-pink-600/35 text-pink-200 border-pink-400/30',
    tip: 'bg-pink-500/10 border-pink-500/25 text-pink-200',
  },
  amber: {
    wrapper: 'from-amber-950/35 to-game-card/80 border-amber-500/30',
    heading: 'text-amber-300',
    badge: 'bg-amber-600/35 text-amber-200 border-amber-400/30',
    tip: 'bg-amber-500/10 border-amber-500/25 text-amber-200',
  },
};

export default function GameHowToPlay({
  title,
  subtitle,
  accent = 'purple',
  steps,
  tip,
}: GameHowToPlayProps) {
  const styles = ACCENT_STYLES[accent];

  return (
    <div
      className={`rounded-3xl bg-gradient-to-b ${styles.wrapper} border p-5 md:p-6 space-y-4 text-left`}
    >
      <div className="space-y-1">
        <h4 className={`text-xs md:text-sm font-black uppercase tracking-wider flex items-center gap-2 ${styles.heading}`}>
          <BookOpen className="w-4 h-4" />
          <span>{title}</span>
        </h4>
        {subtitle && (
          <p className="text-xs text-gray-400 leading-relaxed">{subtitle}</p>
        )}
      </div>

      <div className="space-y-2.5">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="p-3.5 rounded-2xl bg-game-dark/75 border border-game-border/80 space-y-1"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-black shrink-0 ${styles.badge}`}
              >
                {idx + 1}
              </span>
              <span>{step.title}</span>
            </div>
            <p className="text-[11px] md:text-xs text-gray-300 pl-7 leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      {tip && (
        <div className={`px-3.5 py-2.5 rounded-2xl border text-[11px] leading-relaxed ${styles.tip}`}>
          <strong>💡 Məsləhət:</strong> {tip}
        </div>
      )}
    </div>
  );
}
