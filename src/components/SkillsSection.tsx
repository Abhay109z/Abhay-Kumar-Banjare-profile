import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SkillItem } from '../types/profile';
import { safeHref } from '../utils/exporters';

interface SkillsSectionProps {
  skills: [SkillItem, SkillItem, SkillItem];
  selectedSkillId: string;
  onSelectSkill: (skillId: string) => void;
}

export function SkillsSection({
  skills,
  selectedSkillId,
  onSelectSkill,
}: SkillsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeSkill = skills.find((s) => s.id === selectedSkillId) || skills[0];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-20 sm:pt-24">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <div>
          <p className="text-xs font-semibold text-[var(--accent-text)]">Technical Discipline</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]"
          >
            Three core engineering skills
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--ink-body)]">
          Select any skill below to inspect its stack details and representative shipped outcome.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
        {skills.map((skill) => {
          const isSelected = skill.id === activeSkill.id;
          const isImgBroken = Boolean(failedImages[skill.id]);

          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill(skill.id)}
              aria-pressed={isSelected}
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--surface)] shadow-[0_12px_28px_-16px_rgba(29,78,216,0.35)]'
                  : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 hover:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.2)]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                {!isImgBroken ? (
                  <img
                    src={skill.image}
                    alt={`${skill.name} workspace`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [skill.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] p-6">
                    <span className="font-mono-tabular text-2xl font-medium text-[var(--accent-on-dark)]">
                      {skill.indexLabel}
                    </span>
                    <span className="mt-2 text-sm font-medium text-white">
                      {skill.name}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-tabular font-medium text-[var(--accent-text)]">
                    {skill.indexLabel}. {skill.category}
                  </span>
                  <span className="tabular-nums text-[var(--ink-muted)]">{skill.years}</span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">
                  {skill.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
                  {skill.summary}
                </p>

                <div
                  className={`mt-auto pt-5 flex items-center justify-between border-t text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[var(--accent)]/30 text-[var(--accent-text)]'
                      : 'border-[var(--line-soft)] text-[var(--ink-muted)] group-hover:text-[var(--accent-text)]'
                  }`}
                >
                  <span>{isSelected ? 'Selected highlight' : 'View highlight'}</span>
                  <span aria-hidden="true">{isSelected ? 'Active' : 'Inspect'}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Authoritative Deep Navy spotlight band for selected skill outcome */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0F172A] dark:bg-[#0E182B] text-white shadow-[0_18px_42px_-20px_rgba(15,23,42,0.45)]">
        <div className="h-1 w-full bg-[var(--accent)]" aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-9 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[var(--accent-on-dark)]">
              {activeSkill.indexLabel}. Highlighted Work · {activeSkill.name}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white">
              {activeSkill.projectTitle}
            </h3>
            <p className="mt-3 text-xs text-slate-300">
              {activeSkill.tools}
            </p>
            {activeSkill.projectUrl && (
              <a
                href={safeHref(activeSkill.projectUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-8">
            <p className="text-xs font-medium text-[var(--accent-on-dark)]">Key Engineering Outcome</p>
            <p className="mt-2 text-[15px] leading-[1.7] text-slate-200">
              {activeSkill.projectOutcome}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
