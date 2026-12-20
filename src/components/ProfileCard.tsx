import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Moon,
  Share2,
  Sun,
} from 'lucide-react';
import type { ProfileData, ThemeMode } from '../types/profile';
import { getInitials } from '../data/defaultProfile';
import { formatLocalTime } from '../utils/exporters';

interface ProfileCardProps {
  profile: ProfileData;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  selectedSkillId: string;
  onSelectSkill: (skillId: string) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onDownloadVCard: () => void;
  onOpenShare: () => void;
}

export function ProfileCard({
  profile,
  theme,
  onThemeChange,
  selectedSkillId,
  onSelectSkill,
  onCopyEmail,
  emailCopied,
  onDownloadVCard,
  onOpenShare,
}: ProfileCardProps) {
  const [imageError, setImageError] = useState(false);
  const [localTime, setLocalTime] = useState(() => formatLocalTime(profile.timezone));

  const activePhotoSrc =
    profile.avatarMode === 'upload' && profile.customAvatarDataUrl
      ? profile.customAvatarDataUrl
      : profile.avatarMode === 'photo'
        ? profile.portraitUrl
        : null;

  useEffect(() => {
    setImageError(false);
  }, [activePhotoSrc]);

  useEffect(() => {
    setLocalTime(formatLocalTime(profile.timezone));
    const timer = window.setInterval(() => {
      setLocalTime(formatLocalTime(profile.timezone));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [profile.timezone]);

  const showImage = Boolean(activePhotoSrc) && !imageError;

  return (
    <section id="profile" aria-label="Personal profile card" className="pt-8 sm:pt-12">
      <article className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_18px_48px_-22px_rgba(15,23,42,0.22)] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] transition-colors duration-200">
        {/* Crisp horizontal color band crowning the card */}
        <div className="h-1.5 w-full bg-[var(--accent)]" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Portrait column */}
          <div className="relative lg:col-span-5 bg-[#080C14] aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[540px] overflow-hidden">
            {showImage ? (
              <>
                <img
                  src={activePhotoSrc as string}
                  alt={`Portrait of ${profile.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-[#0F172A]/15"
                  aria-hidden="true"
                />
              </>
            ) : (
              <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] p-10 text-center">
                <span className="font-display text-7xl sm:text-8xl font-bold tracking-tight text-[var(--accent-on-dark)]">
                  {getInitials(profile.name)}
                </span>
                <span className="mt-4 text-sm text-slate-300">
                  {profile.role}
                </span>
              </div>
            )}
          </div>

          {/* Identity & interactive details column */}
          <div className="flex flex-col justify-between lg:col-span-7 p-6 sm:p-10 lg:p-12">
            <div>
              {/* Card utility bar: unboxed metadata + working light/dark toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-[var(--line-soft)]">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[var(--ink-muted)] font-medium">
                  <span>{profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-[var(--ink)]">{localTime}</span>
                  {profile.resumeUrl && (
                    <>
                      <span aria-hidden="true">·</span>
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
                      >
                        Resume (PDF)
                      </a>
                    </>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Theme switcher"
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--canvas)] p-1 border border-[var(--line-soft)] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onThemeChange('light')}
                    aria-pressed={theme === 'light'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      theme === 'light'
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onThemeChange('dark')}
                    aria-pressed={theme === 'dark'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      theme === 'dark'
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              {/* Primary Identity */}
              <div className="pt-8">
                <h1
                  className="font-display font-bold tracking-tight text-[var(--ink)] leading-[1.04]"
                  style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', textWrap: 'balance' }}
                >
                  {profile.name}
                </h1>
                <p className="mt-3 text-base sm:text-lg font-semibold text-[var(--accent-text)]">
                  {profile.role}
                </p>
                <p className="mt-4 max-w-[58ch] text-[15px] sm:text-base leading-[1.65] text-[var(--ink-body)]">
                  {profile.bio}
                </p>
              </div>

              {/* Three Technical Skills — interactive numbered rows with crisp active tint */}
              <div className="mt-8 pt-6 border-t border-[var(--line-soft)]">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  Core Technical Skills
                </p>
                <div className="mt-3 divide-y divide-[var(--line-soft)]">
                  {profile.skills.map((skill) => {
                    const isSelected = skill.id === selectedSkillId;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => onSelectSkill(skill.id)}
                        className={`group flex w-full items-center justify-between gap-4 px-3 -mx-3 py-3.5 text-left rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isSelected
                            ? 'bg-[var(--accent-soft)]'
                            : 'hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span
                            className={`font-mono-tabular text-xs font-medium shrink-0 transition-colors ${
                              isSelected
                                ? 'text-[var(--accent-soft-text)]'
                                : 'text-[var(--accent-text)]'
                            }`}
                          >
                            {skill.indexLabel}.
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block truncate text-[15px] font-semibold transition-colors ${
                                isSelected
                                  ? 'text-[var(--accent-soft-text)]'
                                  : 'text-[var(--ink)] group-hover:text-[var(--accent-text)]'
                              }`}
                            >
                              {skill.name}
                            </span>
                            <span
                              className={`mt-0.5 block truncate text-xs ${
                                isSelected
                                  ? 'text-[var(--accent-soft-text)]/80'
                                  : 'text-[var(--ink-muted)]'
                              }`}
                            >
                              {skill.category} · {skill.years}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                            isSelected
                              ? 'text-[var(--accent-soft-text)] translate-x-0.5 -translate-y-0.5'
                              : 'text-[var(--ink-muted)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-[var(--line-soft)]">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
              >
                {emailCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{emailCopied ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={onDownloadVCard}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                <span>Save vCard</span>
              </button>

              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Share2 className="h-4 w-4" />
                <span>Share &amp; Export</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Full-width elevated 4-column key facts bar */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_6px_20px_-14px_rgba(15,23,42,0.16)] divide-y lg:divide-y-0 divide-[var(--line-soft)]">
        {[
          { label: 'Experience', value: profile.metrics.experience },
          { label: 'Deliverables', value: profile.metrics.shipped },
          { label: 'Primary Focus', value: profile.metrics.focus },
          { label: 'Availability', value: profile.metrics.availability },
        ].map((item, idx) => (
          <div
            key={item.label}
            className={`px-5 sm:px-6 py-5 ${
              idx % 2 === 1 ? 'border-l border-[var(--line-soft)]' : ''
            } ${idx >= 2 ? 'lg:border-l lg:border-[var(--line-soft)]' : ''}`}
          >
            <p className="text-xs font-medium text-[var(--accent-text)]">{item.label}</p>
            <p className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[var(--ink)] tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
