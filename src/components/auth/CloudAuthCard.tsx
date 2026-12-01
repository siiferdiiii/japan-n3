"use client";

import React, { useState } from "react";
import { ArrowRight, Cloud, Eye, EyeOff, Loader2 } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ActionButton } from "@/components/ui/Primitives";
import { TargetGoal } from "@/types/learning";

interface CloudAuthCardProps {
  mode: "onboarding" | "upgrade";
  defaultName?: string;
  defaultGoal?: TargetGoal;
}

const GOAL_OPTIONS = [
  { id: "n5", label: "JLPT N5", desc: "Dasar" },
  { id: "n4", label: "JLPT N4", desc: "Menengah" },
  { id: "n3", label: "JLPT N3", desc: "Lancar" },
] as const;

export function CloudAuthCard({
  mode,
  defaultName = "",
  defaultGoal = "n3",
}: CloudAuthCardProps) {
  const { supabaseEnabled, createAccount, signUpWithEmail, signInWithEmail } = useApp();
  const [authTab, setAuthTab] = useState<"signup" | "signin">("signup");
  const [name, setName] = useState(defaultName);
  const [goal, setGoal] = useState<TargetGoal>(defaultGoal);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isSignUp = authTab === "signup";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!supabaseEnabled) {
      setErrorMsg(
        "Supabase belum terhubung di environment (.env.local / Vercel). Gunakan Mode Tamu dulu atau isi URL & Anon Key Supabase."
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMsg("Masukkan alamat email yang valid.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Kata sandi minimal 6 karakter.");
      return;
    }
    if (isSignUp && name.trim().length === 0) {
      setErrorMsg("Masukkan nama panggilan terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    const result = isSignUp
      ? await signUpWithEmail(trimmedEmail, password, name, goal)
      : await signInWithEmail(trimmedEmail, password);
    setSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.error ?? "Terjadi kendala saat autentikasi.");
    }
  };

  const handleGuestContinue = () => {
    setErrorMsg(null);
    createAccount(name.trim() || "Pelajar", goal);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 p-1 rounded-[12px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => {
            setAuthTab("signup");
            setErrorMsg(null);
          }}
          className={`min-h-[44px] rounded-[9px] text-[13px] font-semibold transition-colors cursor-pointer ${
            isSignUp
              ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs"
              : "text-[var(--text-muted)]"
          }`}
        >
          Daftar Baru
        </button>
        <button
          type="button"
          onClick={() => {
            setAuthTab("signin");
            setErrorMsg(null);
          }}
          className={`min-h-[44px] rounded-[9px] text-[13px] font-semibold transition-colors cursor-pointer ${
            !isSignUp
              ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs"
              : "text-[var(--text-muted)]"
          }`}
        >
          Masuk Akun
        </button>
      </div>

      {!supabaseEnabled && (
        <div className="p-3 rounded-[12px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-2.5">
          <Cloud className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
          <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
            Sync cloud menunggu <code className="font-mono text-[11px]">NEXT_PUBLIC_SUPABASE_URL</code> &{" "}
            <code className="font-mono text-[11px]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>. Kamu tetap bisa belajar lewat Mode Tamu di bawah.
          </p>
        </div>
      )}

      {isSignUp && mode === "onboarding" && (
        <>
          <div>
            <label
              htmlFor="auth-name"
              className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
            >
              Nama Panggilan
            </label>
            <input
              id="auth-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Raka"
              maxLength={24}
              className="w-full h-12 px-4 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <span className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Target Akhir Belajar
            </span>
            <div className="grid grid-cols-3 gap-2">
              {GOAL_OPTIONS.map((item) => {
                const selected = goal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    className={`min-h-[54px] p-2.5 rounded-[12px] border text-left transition-colors cursor-pointer ${
                      selected
                        ? "bg-[var(--accent-soft)] border-[var(--accent)]"
                        : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="text-[13px] font-bold text-[var(--text-primary)]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      <div>
        <label
          htmlFor={`auth-email-${mode}`}
          className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
        >
          Email
        </label>
        <input
          id={`auth-email-${mode}`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="w-full h-12 px-4 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div>
        <label
          htmlFor={`auth-password-${mode}`}
          className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
        >
          Kata Sandi
        </label>
        <div className="relative">
          <input
            id={`auth-password-${mode}`}
            type={showPassword ? "text" : "password"}
            autoComplete={isSignUp ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full h-12 pl-4 pr-12 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            className="absolute right-1 top-1 w-10 h-10 rounded-[10px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-[12px] bg-[var(--error-bg)] border border-[var(--error)]/40 text-[13px] text-[var(--error)] leading-snug">
          {errorMsg}
        </div>
      )}

      <div className="pt-1 space-y-2.5">
        <ActionButton type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{isSignUp ? "Membuat Akun..." : "Masuk..."}</span>
            </>
          ) : (
            <>
              <span>
                {mode === "upgrade"
                  ? isSignUp
                    ? "Daftar & Simpan ke Cloud"
                    : "Masuk & Gabungkan Progres"
                  : isSignUp
                    ? "Daftar & Mulai Belajar"
                    : "Masuk & Muat Progres"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </ActionButton>

        {mode === "onboarding" && (
          <ActionButton
            type="button"
            variant="outline"
            onClick={handleGuestContinue}
            disabled={isSignUp && name.trim().length === 0}
          >
            <span>Lanjut Mode Tamu (Simpan di Perangkat)</span>
          </ActionButton>
        )}
      </div>
    </form>
  );
}
