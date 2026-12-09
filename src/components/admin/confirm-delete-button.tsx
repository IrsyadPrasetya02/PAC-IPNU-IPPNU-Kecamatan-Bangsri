"use client";

import { useId, useRef } from "react";
import { Trash2 } from "lucide-react";

interface ConfirmDeleteButtonProps {
  message: string;
  disabled: boolean;
  onConfirm: () => void;
}

export function ConfirmDeleteButton({ message, disabled, onConfirm }: ConfirmDeleteButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const messageId = useId();

  return (
    <>
      <button type="button" disabled={disabled} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-50">
        <Trash2 className="size-3.5" /> Hapus
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={messageId}
        className="fixed inset-0 m-auto w-[min(26rem,calc(100%-2rem))] rounded-2xl border border-line bg-surface p-6 text-ink shadow-xl backdrop:bg-black/50">
        <h2 id={titleId} className="text-lg font-bold text-forest-950">Konfirmasi penghapusan</h2>
        <p id={messageId} className="mt-2 break-words text-sm text-ink-muted">{message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={() => dialog.current?.close()}
            className="rounded-xl border border-line px-4 py-2 text-sm font-semibold">Batal</button>
          <button type="button" disabled={disabled} onClick={() => {
            dialog.current?.close();
            onConfirm();
          }} className="rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white hover:bg-red-800">Ya, hapus</button>
        </div>
      </dialog>
    </>
  );
}
