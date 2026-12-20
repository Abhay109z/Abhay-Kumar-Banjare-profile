import { useEffect, useState, type ChangeEvent } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import type { AccentKey, AvatarMode, ExperienceItem, ProfileData, SkillItem } from '../types/profile';
import { ACCENT_OPTIONS, TIMEZONE_OPTIONS } from '../data/defaultProfile';

interface EditProfileDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  onReset: () => void;
}

type EditorTab = 'identity' | 'skills' | 'projects' | 'appearance';

export function EditProfileDrawer({
  open,
  onClose,
  profile,
  onChange,
  onReset,
}: EditProfileDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (!open) {
      setConfirmReset(false);
      setUploadError('');
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const updateSkill = (index: number, patch: Partial<SkillItem>) => {
    const updated = profile.skills.map((skill, idx) =>
      idx === index ? { ...skill, ...patch } : skill
    ) as ProfileData['skills'];
    onChange({ ...profile, skills: updated });
  };

  const updateProject = (id: string, patch: Partial<ExperienceItem>) => {
    const updated = profile.experience.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    onChange({ ...profile, experience: updated });
  };

  const addProject = () => {
    const nextItem: ExperienceItem = {
      id: `proj-${Date.now()}`,
      period: 'Live Project',
      role: 'New Project',
      company: 'Project Subtitle',
      location: 'Tech Stack',
      url: '',
      summary: 'Brief summary of what you built and its engineering impact.',
    };
    onChange({ ...profile, experience: [...profile.experience, nextItem] });
  };

  const removeProject = (id: string) => {
    onChange({
      ...profile,
      experience: profile.experience.filter((item) => item.id !== id),
    });
  };

  const handleAvatarUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a PNG, JPG, or WebP image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 2 MB.');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...profile,
          avatarMode: 'upload',
          customAvatarDataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const inputClass =
    'h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)]';
  const textareaClass =
    'w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)]';
  const labelClass = 'block text-xs font-semibold text-[var(--ink-muted)] mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close editor"
        onClick={onClose}
        className="absolute inset-0 bg-[#090F1B]/55 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[480px] flex-col border-l border-[var(--line)] bg-[var(--canvas)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0F172A] dark:bg-[#0B1323] px-6 py-4 text-white">
          <div>
            <h2 id="edit-drawer-title" className="font-display text-lg font-bold text-white">
              Edit Profile
            </h2>
            <p className="text-xs text-slate-300">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="border-b border-[var(--line)] bg-[var(--surface)] px-6 py-3">
          <div className="grid grid-cols-4 gap-1 rounded-lg bg-[var(--canvas)] p-1 border border-[var(--line-soft)]">
            {(
              [
                { id: 'identity', label: 'Identity' },
                { id: 'skills', label: 'Skills' },
                { id: 'projects', label: 'Projects' },
                { id: 'appearance', label: 'Theme' },
              ] as Array<{ id: EditorTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="panel-scroll flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {activeTab === 'identity' && (
            <>
              <div>
                <label htmlFor="edit-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={profile.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-role" className={labelClass}>
                  Professional role
                </label>
                <input
                  id="edit-role"
                  type="text"
                  value={profile.role}
                  onChange={(e) => updateField('role', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-bio" className={labelClass}>
                  Short bio
                </label>
                <textarea
                  id="edit-bio"
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => updateField('bio', e.target.value)}
                  className={textareaClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-location" className={labelClass}>
                    Location
                  </label>
                  <input
                    id="edit-location"
                    type="text"
                    value={profile.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-tz" className={labelClass}>
                    Timezone
                  </label>
                  <select
                    id="edit-tz"
                    value={profile.timezone}
                    onChange={(e) => updateField('timezone', e.target.value)}
                    className={inputClass}
                  >
                    {TIMEZONE_OPTIONS.map((tz) => (
                      <option key={tz.value} value={tz.value}>
                        {tz.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="edit-phone"
                    type="text"
                    value={profile.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--line)] space-y-4">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">Links</p>
                <div>
                  <label htmlFor="edit-website" className={labelClass}>
                    Website (optional)
                  </label>
                  <input
                    id="edit-website"
                    type="url"
                    value={profile.website}
                    onChange={(e) => updateField('website', e.target.value)}
                    placeholder="https://yourdomain.com"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="edit-github" className={labelClass}>
                      GitHub URL
                    </label>
                    <input
                      id="edit-github"
                      type="url"
                      value={profile.github}
                      onChange={(e) => updateField('github', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-linkedin" className={labelClass}>
                      LinkedIn URL
                    </label>
                    <input
                      id="edit-linkedin"
                      type="url"
                      value={profile.linkedin}
                      onChange={(e) => updateField('linkedin', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--line)] space-y-4">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">Key Facts Strip</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="edit-m-exp" className={labelClass}>
                      Experience
                    </label>
                    <input
                      id="edit-m-exp"
                      type="text"
                      value={profile.metrics.experience}
                      onChange={(e) =>
                        updateField('metrics', { ...profile.metrics, experience: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-m-ship" className={labelClass}>
                      Deliverables
                    </label>
                    <input
                      id="edit-m-ship"
                      type="text"
                      value={profile.metrics.shipped}
                      onChange={(e) =>
                        updateField('metrics', { ...profile.metrics, shipped: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-m-focus" className={labelClass}>
                      Primary Focus
                    </label>
                    <input
                      id="edit-m-focus"
                      type="text"
                      value={profile.metrics.focus}
                      onChange={(e) =>
                        updateField('metrics', { ...profile.metrics, focus: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-m-avail" className={labelClass}>
                      Availability
                    </label>
                    <input
                      id="edit-m-avail"
                      type="text"
                      value={profile.metrics.availability}
                      onChange={(e) =>
                        updateField('metrics', { ...profile.metrics, availability: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {profile.skills.map((skill, idx) => (
                <div
                  key={skill.id}
                  className={idx > 0 ? 'pt-6 border-t border-[var(--line)]' : ''}
                >
                  <p className="font-mono-tabular text-xs font-medium text-[var(--accent-text)] mb-3">
                    Skill {skill.indexLabel}
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor={`skill-name-${idx}`} className={labelClass}>
                        Skill name
                      </label>
                      <input
                        id={`skill-name-${idx}`}
                        type="text"
                        value={skill.name}
                        onChange={(e) => updateSkill(idx, { name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`skill-cat-${idx}`} className={labelClass}>
                          Discipline
                        </label>
                        <input
                          id={`skill-cat-${idx}`}
                          type="text"
                          value={skill.category}
                          onChange={(e) => updateSkill(idx, { category: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor={`skill-yrs-${idx}`} className={labelClass}>
                          Focus label
                        </label>
                        <input
                          id={`skill-yrs-${idx}`}
                          type="text"
                          value={skill.years}
                          onChange={(e) => updateSkill(idx, { years: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor={`skill-summary-${idx}`} className={labelClass}>
                        Description
                      </label>
                      <textarea
                        id={`skill-summary-${idx}`}
                        rows={2}
                        value={skill.summary}
                        onChange={(e) => updateSkill(idx, { summary: e.target.value })}
                        className={textareaClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`skill-tools-${idx}`} className={labelClass}>
                        Tools line
                      </label>
                      <input
                        id={`skill-tools-${idx}`}
                        type="text"
                        value={skill.tools}
                        onChange={(e) => updateSkill(idx, { tools: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`skill-proj-${idx}`} className={labelClass}>
                        Highlight project
                      </label>
                      <input
                        id={`skill-proj-${idx}`}
                        type="text"
                        value={skill.projectTitle}
                        onChange={(e) => updateSkill(idx, { projectTitle: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`skill-url-${idx}`} className={labelClass}>
                        Live demo URL
                      </label>
                      <input
                        id={`skill-url-${idx}`}
                        type="url"
                        value={skill.projectUrl || ''}
                        onChange={(e) => updateSkill(idx, { projectUrl: e.target.value })}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`skill-outcome-${idx}`} className={labelClass}>
                        Project outcome
                      </label>
                      <textarea
                        id={`skill-outcome-${idx}`}
                        rows={2}
                        value={skill.projectOutcome}
                        onChange={(e) => updateSkill(idx, { projectOutcome: e.target.value })}
                        className={textareaClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  Featured Projects ({profile.experience.length})
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {profile.experience.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="pt-4 border-t border-[var(--line)] space-y-3 first-of-type:pt-0 first-of-type:border-t-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-text)]">
                      Project 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeProject(proj.id)}
                      aria-label={`Remove ${proj.role}`}
                      className="inline-flex h-7 items-center gap-1 rounded px-2 text-xs text-[var(--ink-muted)] hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor={`proj-title-${proj.id}`} className={labelClass}>
                        Title
                      </label>
                      <input
                        id={`proj-title-${proj.id}`}
                        type="text"
                        value={proj.role}
                        onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`proj-tags-${proj.id}`} className={labelClass}>
                        Stack label
                      </label>
                      <input
                        id={`proj-tags-${proj.id}`}
                        type="text"
                        value={proj.location}
                        onChange={(e) => updateProject(proj.id, { location: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`proj-sub-${proj.id}`} className={labelClass}>
                      Subtitle
                    </label>
                    <input
                      id={`proj-sub-${proj.id}`}
                      type="text"
                      value={proj.company}
                      onChange={(e) => updateProject(proj.id, { company: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`proj-url-${proj.id}`} className={labelClass}>
                      Live demo URL
                    </label>
                    <input
                      id={`proj-url-${proj.id}`}
                      type="url"
                      value={proj.url || ''}
                      onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`proj-summary-${proj.id}`} className={labelClass}>
                      Summary
                    </label>
                    <textarea
                      id={`proj-summary-${proj.id}`}
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => updateProject(proj.id, { summary: e.target.value })}
                      className={textareaClass}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-[var(--line)] space-y-3">
                <p className="text-xs font-semibold text-[var(--accent-text)]">Education</p>
                <div>
                  <label htmlFor="edu-degree" className={labelClass}>
                    Degree
                  </label>
                  <input
                    id="edu-degree"
                    type="text"
                    value={profile.education.degree}
                    onChange={(e) =>
                      updateField('education', { ...profile.education, degree: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edu-inst" className={labelClass}>
                    Institution
                  </label>
                  <input
                    id="edu-inst"
                    type="text"
                    value={profile.education.institution}
                    onChange={(e) =>
                      updateField('education', { ...profile.education, institution: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edu-expected" className={labelClass}>
                    Expected graduation
                  </label>
                  <input
                    id="edu-expected"
                    type="text"
                    value={profile.education.expected}
                    onChange={(e) =>
                      updateField('education', { ...profile.education, expected: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-7">
              <div>
                <p className="text-xs font-semibold text-[var(--ink-muted)] mb-3">
                  Accent color theme
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {ACCENT_OPTIONS.map((opt) => {
                    const active = profile.accent === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => updateField('accent', opt.key as AccentKey)}
                        aria-pressed={active}
                        className={`flex h-11 items-center gap-3 rounded-lg border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]'
                            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-body)] hover:border-[var(--accent)]/60'
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: opt.swatchLight }}
                          aria-hidden="true"
                        />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--line)]">
                <p className="text-xs font-semibold text-[var(--ink-muted)] mb-3">
                  Portrait display
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { value: 'photo', label: 'Photo' },
                      { value: 'upload', label: 'Custom' },
                      { value: 'monogram', label: 'Initials' },
                    ] as Array<{ value: AvatarMode; label: string }>
                  ).map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => updateField('avatarMode', mode.value)}
                      aria-pressed={profile.avatarMode === mode.value}
                      className={`h-10 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        profile.avatarMode === mode.value
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]'
                          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-body)] hover:border-[var(--accent)]/60'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <label className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer">
                  <Upload className="h-4 w-4" />
                  <span>Upload portrait image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="sr-only"
                  />
                </label>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  PNG, JPG, or WebP up to 2 MB. Stored locally in your browser.
                </p>
                {uploadError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--surface)] px-6 py-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[var(--ink-muted)] hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset default</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="h-9 rounded-lg bg-rose-600 px-3 text-xs font-medium text-white hover:bg-rose-700 cursor-pointer"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="h-9 rounded-lg px-2.5 text-xs font-medium text-[var(--ink-muted)] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer shadow-sm"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
