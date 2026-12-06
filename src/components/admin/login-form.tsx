"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { loginAdminAction, type LoginFormState } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { sanitizeAdminRedirectPath } from "@/lib/supabase/client";

const INITIAL_STATE: LoginFormState = {};

export function LoginForm() {
  const searchParams = useSearchParams();
  const nextPath = sanitizeAdminRedirectPath(searchParams.get("next"));

  const [state, formAction, isPending] = useActionState(
    loginAdminAction,
    INITIAL_STATE
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={nextPath} />

      {state?.error ? (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs sm:text-[0.8125rem] font-medium text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{state.error}</span>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="admin-email"
          className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
        >
          Email Pengurus
        </label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle"
          />
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state?.email ?? ""}
            placeholder="admin@pacbangsri.or.id"
            disabled={isPending}
            className="w-full rounded-xl border border-line bg-canvas/60 pl-10 pr-4 py-3 text-sm text-forest-950 placeholder:text-ink-subtle/70 transition-colors focus:bg-surface focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 disabled:opacity-60"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="admin-password"
          className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
        >
          Kata Sandi
        </label>
        <div className="relative">
          <Lock
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle"
          />
          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            disabled={isPending}
            className="w-full rounded-xl border border-line bg-canvas/60 pl-10 pr-11 py-3 text-sm text-forest-950 placeholder:text-ink-subtle/70 transition-colors focus:bg-surface focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 disabled:opacity-60"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-ink-subtle hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        variant="emerald"
        size="lg"
        disabled={isPending}
        className="w-full rounded-xl py-3.5 mt-1"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
            <span>Memverifikasi Akun...</span>
          </>
        ) : (
          <>
            <span>Masuk ke Admin Panel</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </>
        )}
      </Button>
    </form>
  );
}

export function LoginFormSkeleton() {
  return (
    <div className="space-y-5 animate-pulse" aria-hidden="true">
      <div className="space-y-1.5">
        <div className="h-4 w-28 rounded bg-muted" />
        <div className="h-11 w-full rounded-xl bg-muted" />
      </div>
      <div className="space-y-1.5">
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-11 w-full rounded-xl bg-muted" />
      </div>
      <div className="h-12 w-full rounded-xl bg-muted" />
    </div>
  );
}
