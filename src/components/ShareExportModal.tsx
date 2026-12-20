import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, FileCode2, ImageDown, X } from 'lucide-react';
import type { ProfileData } from '../types/profile';
import { buildVCard, copyTextToClipboard, slugifyName } from '../utils/exporters';

interface ShareExportModalProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
  onDownloadVCard: () => void;
  onDownloadStandaloneHtml: () => void;
  onNotify: (message: string) => void;
}

type QrMode = 'vcard' | 'url';

export function ShareExportModal({
  open,
  onClose,
  profile,
  onDownloadVCard,
  onDownloadStandaloneHtml,
  onNotify,
}: ShareExportModalProps) {
  const [qrMode, setQrMode] = useState<QrMode>('vcard');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setQrError(false);
    const payload = qrMode === 'vcard' ? buildVCard(profile) : shareUrl || 'https://github.com/Abhay109z';

    QRCode.toDataURL(payload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 300,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
          setQrError(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl('');
          setQrError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, qrMode, profile, shareUrl]);

  if (!open) return null;

  const handleCopyUrl = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setLinkCopied(true);
      onNotify('Profile link copied to clipboard.');
      window.setTimeout(() => setLinkCopied(false), 2000);
    } else {
      onNotify('Select the URL field and press Ctrl/Cmd+C to copy.');
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const anchor = document.createElement('a');
    anchor.href = qrDataUrl;
    anchor.download = `${slugifyName(profile.name)}-${qrMode}-qr.png`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    onNotify('QR code PNG downloaded.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <button
        type="button"
        aria-label="Close share modal"
        onClick={onClose}
        className="absolute inset-0 bg-[#090F1B]/60 backdrop-blur-[2px] cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl">
        <div className="h-1.5 w-full bg-[var(--accent)]" aria-hidden="true" />
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="share-modal-title"
                className="font-display text-xl font-bold text-[var(--ink)]"
              >
                Share &amp; Export
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-body)]">
                Scan to save contact details or export a standalone copy.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* QR mode toggle */}
          <div className="mt-6 grid grid-cols-2 gap-1 rounded-lg bg-[var(--canvas)] border border-[var(--line-soft)] p-1">
            <button
              type="button"
              onClick={() => setQrMode('vcard')}
              aria-pressed={qrMode === 'vcard'}
              className={`h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                qrMode === 'vcard'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Contact vCard QR
            </button>
            <button
              type="button"
              onClick={() => setQrMode('url')}
              aria-pressed={qrMode === 'url'}
              className={`h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                qrMode === 'url'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Page Link QR
            </button>
          </div>

          {/* QR Display */}
          <div className="mt-5 flex flex-col items-center rounded-xl border border-[var(--line-soft)] bg-[var(--surface-subtle)] p-6">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={qrMode === 'vcard' ? `vCard QR code for ${profile.name}` : 'Page link QR code'}
                className="h-48 w-48 rounded-lg bg-white p-2 border border-[var(--line)] shadow-sm"
              />
            ) : (
              <div className="flex h-48 w-48 items-center justify-center rounded-lg border border-[var(--line)] bg-white px-4 text-center text-xs text-slate-600">
                {qrError ? 'Could not generate QR for this payload.' : 'Generating QR...'}
              </div>
            )}
            <p className="mt-3 text-center text-xs text-[var(--ink-muted)]">
              {qrMode === 'vcard'
                ? `Point a phone camera to save ${profile.name}'s contact card.`
                : 'Point a phone camera to open this profile webpage.'}
            </p>
            {qrDataUrl && (
              <button
                type="button"
                onClick={handleDownloadQr}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 cursor-pointer"
              >
                <ImageDown className="h-3.5 w-3.5" />
                <span>Download QR (PNG)</span>
              </button>
            )}
          </div>

          {/* Copy link */}
          <div className="mt-5 flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Profile URL"
              className="h-10 min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3 font-mono-tabular text-xs text-[var(--ink-body)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--line)] px-3.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors shrink-0 cursor-pointer"
            >
              {linkCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{linkCopied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Export actions */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[var(--line-soft)]">
            <button
              type="button"
              onClick={onDownloadVCard}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Save vCard</span>
            </button>

            <button
              type="button"
              onClick={onDownloadStandaloneHtml}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              <FileCode2 className="h-4 w-4" />
              <span>Export index.html</span>
            </button>
          </div>

          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            The exported <span className="font-mono-tabular">index.html</span> includes embedded CSS and JavaScript with a working light/dark toggle and opens directly in any browser.
          </p>
        </div>
      </div>
    </div>
  );
}
