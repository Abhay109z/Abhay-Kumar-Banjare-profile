import { ArrowUpRight, FileText, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem, SkillGroup } from '../types/profile';
import { safeHref } from '../utils/exporters';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  education: EducationItem;
  toolkit: SkillGroup[];
  resumeUrl?: string;
}

export function ExperienceSection({
  experience,
  education,
  toolkit,
  resumeUrl,
}: ExperienceSectionProps) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="pt-20 sm:pt-24">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <div>
          <p className="text-xs font-semibold text-[var(--accent-text)]">Selected Projects</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]"
          >
            Deployed systems &amp; builds
          </h2>
        </div>
        {resumeUrl && (
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors shrink-0 self-start sm:self-auto"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View Full Resume (PDF)</span>
          </a>
        )}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_8px_24px_-18px_rgba(15,23,42,0.18)] divide-y divide-[var(--line-soft)]">
        {experience.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 px-6 sm:px-8 py-7 hover:bg-[var(--surface-subtle)] transition-colors duration-150"
          >
            <div className="md:col-span-3">
              <p className="font-mono-tabular text-xs font-medium text-[var(--accent-text)]">
                {item.period}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                {item.location}
              </p>
              {item.url && (
                <a
                  href={safeHref(item.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent-text)] underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--accent)] transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                {item.role}
              </h3>
              <p className="mt-1 text-sm text-[var(--accent-text)] font-medium">
                {item.company}
              </p>
            </div>

            <p className="md:col-span-5 text-sm leading-relaxed text-[var(--ink-body)]">
              {item.summary}
            </p>
          </div>
        ))}
      </div>

      {/* Education + Complete Technical Toolkit */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_8px_24px_-18px_rgba(15,23,42,0.16)] flex flex-col">
          <div className="h-1 w-full bg-[var(--accent)]" aria-hidden="true" />
          <div className="p-6 sm:p-8 flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[var(--ink)]">
                {education.degree}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-body)]">
                {education.institution}
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-[var(--line-soft)] font-mono-tabular text-xs font-medium text-[var(--ink-muted)]">
              {education.expected}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_8px_24px_-18px_rgba(15,23,42,0.16)] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[var(--accent-text)]">
            Complete Technical Toolkit
          </p>
          <dl className="mt-4 divide-y divide-[var(--line-soft)]">
            {toolkit.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3"
              >
                <dt className="sm:col-span-4 text-xs font-semibold text-[var(--ink)]">
                  {group.label}
                </dt>
                <dd className="sm:col-span-8 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-body)]">
                  {group.items}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
