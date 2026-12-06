"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";
import { sanitizeRichHtml, stripHtmlToPlain } from "@/lib/content";
import { estimateReadingMinutes } from "@/lib/format";
import { uploadFileViaAdminApi } from "./image-upload-field";

interface RichTextEditorProps {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
  folder?: string;
}

/**
 * Rich Text Editor WYSIWYG terintegrasi .prose-heritage & Cloudinary Image Upload.
 * Menghasilkan HTML semantik bersih (<p>, <h2>, <h3>, <strong>, <em>, <blockquote>, <ul>, <ol>, <a>, <img>)
 * yang tersinkron langsung ke hidden input untuk Server Actions.
 */
export function RichTextEditor({
  name,
  label,
  defaultValue = "",
  placeholder = "Tuliskan isi naskah atau berita secara lengkap di sini...",
  folder = "pac-ipnu-ippnu-bangsri/artikel",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const savedRangeRef = useRef<Range | null>(null);

  const [html, setHtml] = useState<string>(() =>
    sanitizeRichHtml(defaultValue)
  );
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Set konten awal sekali saat mount agar posisi kursor pengguna tidak pernah melompat saat mengetik
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = sanitizeRichHtml(defaultValue);
    }
  }, [defaultValue]);

  function syncHtmlFromDom() {
    if (!editorRef.current) return;
    setHtml(sanitizeRichHtml(editorRef.current.innerHTML));
  }

  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current) {
      const range = sel.getRangeAt(0);
      if (editorRef.current.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
      }
    }
  }

  function restoreSelection() {
    if (!savedRangeRef.current) return;
    const sel = window.getSelection();
    if (!sel) return;
    sel.removeAllRanges();
    sel.addRange(savedRangeRef.current);
  }

  function exec(command: string, value?: string) {
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand(command, false, value);
    saveSelection();
    syncHtmlFromDom();
  }

  function handleApplyLink() {
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      setShowLinkBox(false);
      return;
    }
    const normalized =
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("/")
        ? trimmed
        : `https://${trimmed}`;

    exec("createLink", normalized);
    setLinkUrl("");
    setShowLinkBox(false);
  }

  async function handleInsertImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setIsUploadingImage(true);
    try {
      const uploadedUrl = await uploadFileViaAdminApi(file, folder);
      editorRef.current?.focus();
      restoreSelection();
      document.execCommand(
        "insertHTML",
        false,
        `<p><img src="${uploadedUrl}" alt="Ilustrasi artikel" /></p><p><br /></p>`
      );
      syncHtmlFromDom();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Gagal menyisipkan gambar ke dalam editor."
      );
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  const plainText = stripHtmlToPlain(html);
  const wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  const readMinutes = wordCount > 0 ? estimateReadingMinutes(html) : 0;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-[0.8125rem] font-bold text-forest-950">
          {label}
        </span>
        <span className="text-[0.6875rem] font-medium text-ink-subtle">
          {wordCount} kata {wordCount > 0 ? `• ~${readMinutes} menit baca` : ""}
        </span>
      </div>

      <input type="hidden" name={name} value={html} />

      <div className="rounded-2xl border border-line bg-surface overflow-hidden focus-within:border-emerald-800 focus-within:ring-2 focus-within:ring-emerald-800/20 transition-all">
        {/* Toolbar Rich Text */}
        <div className="flex flex-wrap items-center gap-1 border-b border-line bg-canvas/80 px-2.5 py-2">
          <ToolbarButton
            title="Paragraf Normal"
            onClick={() => exec("formatBlock", "P")}
          >
            <Pilcrow className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Subjudul Utama (H2)"
            onClick={() => exec("formatBlock", "H2")}
          >
            <Heading2 className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Subjudul Bagian (H3)"
            onClick={() => exec("formatBlock", "H3")}
          >
            <Heading3 className="w-4 h-4" />
          </ToolbarButton>

          <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />

          <ToolbarButton title="Tebal (Bold)" onClick={() => exec("bold")}>
            <Bold className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton title="Miring (Italic)" onClick={() => exec("italic")}>
            <Italic className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Garis Bawah (Underline)"
            onClick={() => exec("underline")}
          >
            <Underline className="w-4 h-4" />
          </ToolbarButton>

          <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />

          <ToolbarButton
            title="Daftar Poin (Bullet List)"
            onClick={() => exec("insertUnorderedList")}
          >
            <List className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Daftar Bernomor (Numbered List)"
            onClick={() => exec("insertOrderedList")}
          >
            <ListOrdered className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Kutipan (Blockquote)"
            onClick={() => exec("formatBlock", "BLOCKQUOTE")}
          >
            <Quote className="w-4 h-4" />
          </ToolbarButton>

          <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />

          <ToolbarButton
            title="Sisipkan Tautan"
            onClick={() => {
              saveSelection();
              setShowLinkBox((prev) => !prev);
            }}
          >
            <Link2 className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton title="Hapus Tautan" onClick={() => exec("unlink")}>
            <Unlink className="w-4 h-4" />
          </ToolbarButton>

          <ToolbarButton
            title="Unggah & Sisipkan Gambar (Cloudinary)"
            disabled={isUploadingImage}
            onClick={() => {
              saveSelection();
              fileInputRef.current?.click();
            }}
          >
            {isUploadingImage ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-800" />
            ) : (
              <ImagePlus className="w-4 h-4" />
            )}
          </ToolbarButton>

          <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />

          <ToolbarButton title="Urungkan (Undo)" onClick={() => exec("undo")}>
            <Undo2 className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton title="Ulangi (Redo)" onClick={() => exec("redo")}>
            <Redo2 className="w-4 h-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Bersihkan Format"
            onClick={() => exec("removeFormat")}
          >
            <RemoveFormatting className="w-4 h-4" />
          </ToolbarButton>
        </div>

        {/* Bar Input Tautan */}
        {showLinkBox ? (
          <div className="flex flex-wrap items-center gap-2 border-b border-line bg-secondary/60 px-3 py-2">
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://contoh.or.id"
              className="flex-1 min-w-[12rem] rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-forest-950 focus:border-emerald-800 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleApplyLink}
              className="rounded-lg bg-emerald-800 text-white px-3 py-1.5 text-xs font-bold hover:bg-forest-950 cursor-pointer"
            >
              Terapkan Tautan
            </button>
            <button
              type="button"
              onClick={() => setShowLinkBox(false)}
              className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-forest-950 cursor-pointer"
            >
              Batal
            </button>
          </div>
        ) : null}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          onChange={handleInsertImage}
          className="sr-only"
        />

        {/* Area Penulisan WYSIWYG */}
        <div className="relative">
          {!plainText ? (
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-5 top-4 text-sm text-ink-subtle/70"
            >
              {placeholder}
            </span>
          ) : null}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label={label}
            onInput={syncHtmlFromDom}
            onBlur={() => {
              saveSelection();
              syncHtmlFromDom();
            }}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            className="prose-heritage min-h-[18rem] max-h-[34rem] overflow-y-auto px-5 py-4 focus:outline-none"
          />
        </div>
      </div>

      {errorMsg ? (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      ) : null}
    </div>
  );
}

function ToolbarButton({
  title,
  onClick,
  disabled,
  children,
}: {
  title: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onMouseDown={(e) => {
        // Cegah editor kehilangan fokus seleksi saat tombol toolbar ditekan
        e.preventDefault();
      }}
      onClick={onClick}
      className="w-8 h-8 rounded-lg text-forest-950 hover:bg-surface hover:text-emerald-800 border border-transparent hover:border-line flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
    >
      {children}
    </button>
  );
}

