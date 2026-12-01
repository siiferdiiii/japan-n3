"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Layers, PlayCircle, User, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Belajar", icon: BookOpen },
  { href: "/watch", label: "Tonton", icon: PlayCircle },
  { href: "/flashcards", label: "Flashcard", icon: Layers },
  { href: "/profile", label: "Profil", icon: User },
];

export function MobileFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-[var(--bg-canvas)] flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh flex flex-col bg-[var(--bg-canvas)] border-x border-[var(--border-subtle)]/60">
        {children}
      </div>
    </div>
  );
}

export function ExploreShell({
  title,
  subtitle,
  rightSlot,
  children,
}: {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <MobileFrame>
      <header className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div>
          <h1 className="text-[19px] font-bold tracking-tight text-[var(--text-primary)]">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-[13px] text-[var(--text-muted)] mt-0.5">{subtitle}</p>
          ) : null}
        </div>
        {rightSlot ? <div>{rightSlot}</div> : null}
      </header>

      <main className="flex-1 px-5 py-5 pb-24 overflow-y-auto">{children}</main>

      <nav
        aria-label="Navigasi utama"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] px-2 pb-[env(safe-area-inset-bottom)] z-30"
      >
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </MobileFrame>
  );
}

/**
 * Focus Mode Shell (PRD Section 5.1):
 * Strictly hides bottom navbar and dashboard metrics.
 * Enforces 3 vertical zones: Thin Header -> Center Stage -> Bottom Thumb Zone.
 */
export function FocusShell({
  onCloseHref = "/",
  onCloseClick,
  progressPercent,
  counterLabel,
  centerStage,
  thumbZone,
}: {
  onCloseHref?: string;
  onCloseClick?: () => void;
  progressPercent: number;
  counterLabel: string;
  centerStage: React.ReactNode;
  thumbZone: React.ReactNode;
}) {
  const clamped = Math.max(0, Math.min(100, progressPercent));

  return (
    <MobileFrame>
      <header className="h-14 px-5 flex items-center gap-3 shrink-0">
        {onCloseClick ? (
          <button
            type="button"
            onClick={onCloseClick}
            aria-label="Tutup latihan"
            className="w-10 h-10 -ml-2 flex items-center justify-center rounded-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <Link
            href={onCloseHref}
            aria-label="Kembali"
            className="w-10 h-10 -ml-2 flex items-center justify-center rounded-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
          >
            <X className="w-5 h-5" />
          </Link>
        )}

        <div className="flex-1 h-1.5 bg-[var(--bg-surface)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300 rounded-full"
            style={{ width: `${clamped}%` }}
          />
        </div>

        <span className="text-[13px] font-medium text-[var(--text-muted)] tabular-nums min-w-[44px] text-right">
          {counterLabel}
        </span>
      </header>

      <main className="flex-1 px-5 py-3 flex flex-col justify-center">
        {centerStage}
      </main>

      <footer className="px-5 pt-3 pb-6 shrink-0 border-t border-[var(--border-subtle)]/50 bg-[var(--bg-canvas)]">
        {thumbZone}
      </footer>
    </MobileFrame>
  );
}
