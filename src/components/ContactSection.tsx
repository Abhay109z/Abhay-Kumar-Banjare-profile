import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileCode2, Mail, RotateCcw } from 'lucide-react';
import type { ProfileData } from '../types/profile';
import { copyTextToClipboard, formatDisplayUrl, safeHref } from '../utils/exporters';

interface ContactSectionProps {
  profile: ProfileData;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onDownloadVCard: () => void;
  onDownloadStandaloneHtml: () => void;
  onNotify: (message: string) => void;
}

export function ContactSection({
  profile,
  onCopyEmail,
  emailCopied,
  onDownloadVCard,
  onDownloadStandaloneHtml,
  onNotify,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedDraft, setPreparedDraft] = useState<{ mailto: string; plain: string } | null>(
    null
  );
  const [draftCopied, setDraftCopied] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subject = `Hello from ${cleanName} — via Profile Card`;
    const body = `${cleanMsg}\n\n—\n${cleanName}\n${cleanEmail}`;
    const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const plain = `To: ${profile.email}\nSubject: ${subject}\n\n${body}`;
    setPreparedDraft({ mailto, plain });

    const copied = await copyTextToClipboard(plain);
    if (copied) {
      setDraftCopied(true);
      onNotify('Message draft ready and copied to clipboard.');
      window.setTimeout(() => setDraftCopied(false), 2200);
    } else {
      onNotify('Message draft ready below.');
    }
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    const ok = await copyTextToClipboard(preparedDraft.plain);
    if (ok) {
      setDraftCopied(true);
      onNotify('Draft copied to clipboard.');
      window.setTimeout(() => setDraftCopied(false), 2200);
    }
  };

  const handleClear = () => {
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setError('');
    setPreparedDraft(null);
    setDraftCopied(false);
  };

  const links = [
    profile.website
      ? { label: formatDisplayUrl(profile.website) || 'Website', href: safeHref(profile.website) }
      : null,
    profile.github ? { label: 'GitHub', href: safeHref(profile.github) } : null,
    profile.linkedin ? { label: 'LinkedIn', href: safeHref(profile.linkedin) } : null,
    profile.resumeUrl ? { label: 'Resume (PDF)', href: profile.resumeUrl } : null,
  ].filter(Boolean) as Array<{ label: string; href: string }>;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-20 sm:pt-24 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-[var(--line)] pt-14">
        {/* Left column: Direct contact & exports */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold text-[var(--accent-text)]">Get in Touch</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]"
            style={{ textWrap: 'balance' }}
          >
            Connect or save this profile
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-body)]">
            Reach out directly regarding engineering roles, technical collaborations, or export a standalone copy of this profile card for offline viewing.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--ink-muted)]">Email</p>
                <p className="mt-1 truncate text-sm font-semibold text-[var(--ink)]">
                  {profile.email}
                </p>
              </div>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors shrink-0 cursor-pointer"
              >
                {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{emailCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {profile.phone && (
              <div className="border-b border-[var(--line)] pb-4">
                <p className="text-xs font-medium text-[var(--ink-muted)]">Phone</p>
                <a
                  href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                  className="mt-1 inline-block font-mono-tabular text-sm font-medium text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors"
                >
                  {profile.phone}
                </a>
              </div>
            )}

            {links.length > 0 && (
              <div className="border-b border-[var(--line)] pb-4">
                <p className="text-xs font-medium text-[var(--ink-muted)]">Online</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onDownloadVCard}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>Save vCard (.vcf)</span>
            </button>

            <button
              type="button"
              onClick={onDownloadStandaloneHtml}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              <FileCode2 className="h-4 w-4" />
              <span>Export index.html</span>
            </button>
          </div>
        </div>

        {/* Right column: Working message composer */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_14px_34px_-20px_rgba(15,23,42,0.2)]"
          >
            <div className="h-1 w-full bg-[var(--accent)]" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                    Draft a message
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-body)]">
                    Prepares a ready-to-send email draft and copies it to your clipboard.
                  </p>
                </div>
                {(senderName || senderEmail || message || preparedDraft) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--ink-muted)] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Priya Sharma"
                    className="h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--ink-muted)] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="priya@company.com"
                    className="h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--ink-muted)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Share details about the role, project, or question..."
                  className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3.5 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>Prepare Draft</span>
                </button>

                {preparedDraft && (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
                    >
                      {draftCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{draftCopied ? 'Draft Copied' : 'Copy Draft'}</span>
                    </button>

                    <a
                      href={preparedDraft.mailto}
                      className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
