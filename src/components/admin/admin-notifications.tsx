"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, X } from "lucide-react";

const NotificationContext = createContext<((message: string) => void) | null>(null);

export function useAdminNotification() {
  const notify = useContext(NotificationContext);
  if (!notify) throw new Error("AdminNotifications provider is required.");
  return notify;
}

export function AdminNotifications({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<{ message: string } | null>(null);
  const notify = useCallback((message: string) => setNotice({ message }), []);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 6000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="fixed inset-x-4 top-16 z-50 mx-auto w-fit max-w-[calc(100%-2rem)] sm:inset-x-auto sm:right-6 sm:top-20 sm:max-w-md">
        <div role="status" aria-atomic="true">
          {notice && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-800/25 bg-surface py-3 pl-4 pr-12 text-sm font-semibold text-forest-950 shadow-lg">
              <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-emerald-700" />
              {notice.message}
            </div>
          )}
        </div>
        {notice && (
          <button type="button" onClick={() => setNotice(null)} aria-label="Tutup notifikasi"
            className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink-muted hover:text-forest-950">
            <X className="size-4" />
          </button>
        )}
      </div>
    </NotificationContext.Provider>
  );
}
