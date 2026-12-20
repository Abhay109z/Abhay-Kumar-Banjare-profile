import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ProfileData, ThemeMode } from './types/profile';
import {
  DEFAULT_PROFILE,
  STORAGE_KEY_PROFILE,
  STORAGE_KEY_THEME,
  loadSavedProfile,
} from './data/defaultProfile';
import {
  buildStandaloneHtml,
  buildVCard,
  copyTextToClipboard,
  downloadTextFile,
  slugifyName,
} from './utils/exporters';
import { Header } from './components/Header';
import { ProfileCard } from './components/ProfileCard';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { EditProfileDrawer } from './components/EditProfileDrawer';
import { ShareExportModal } from './components/ShareExportModal';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [profile, setProfile] = useState<ProfileData>(loadSavedProfile);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('skill-1');
  const [editOpen, setEditOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', profile.accent);
    document.title = `${profile.name || 'Profile'} — Personal Profile Card`;
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch {
      notify('Could not save changes locally (browser storage full).');
    }
  }, [profile, notify]);

  const handleSelectSkillFromCard = useCallback((skillId: string) => {
    setSelectedSkillId(skillId);
    const el = document.getElementById('skills');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = profile.email.trim();
    if (!email) return;

    const ok = await copyTextToClipboard(email);
    if (ok) {
      setEmailCopied(true);
      notify(`Copied ${email}`);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } else {
      notify(`Email: ${email}`);
    }
  }, [profile.email, notify]);

  const handleDownloadVCard = useCallback(() => {
    const vcf = buildVCard(profile);
    downloadTextFile(`${slugifyName(profile.name)}.vcf`, vcf, 'text/vcard;charset=utf-8');
    notify('Contact vCard (.vcf) downloaded.');
  }, [profile, notify]);

  const handleDownloadStandaloneHtml = useCallback(() => {
    const html = buildStandaloneHtml(profile, theme);
    downloadTextFile('index.html', html, 'text/html;charset=utf-8');
    notify('Standalone index.html exported.');
  }, [profile, theme, notify]);

  const handleResetProfile = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setSelectedSkillId('skill-1');
    try {
      localStorage.removeItem(STORAGE_KEY_PROFILE);
    } catch {
      // Ignore
    }
    notify('Profile reset to default details.');
  }, [notify]);

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-200">
      <Header name={profile.name} onEditClick={() => setEditOpen(true)} />

      <main className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <ProfileCard
          profile={profile}
          theme={theme}
          onThemeChange={setTheme}
          selectedSkillId={selectedSkillId}
          onSelectSkill={handleSelectSkillFromCard}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onDownloadVCard={handleDownloadVCard}
          onOpenShare={() => setShareOpen(true)}
        />

        <SkillsSection
          skills={profile.skills}
          selectedSkillId={selectedSkillId}
          onSelectSkill={setSelectedSkillId}
        />

        <ExperienceSection
          experience={profile.experience}
          education={profile.education}
          toolkit={profile.toolkit}
          resumeUrl={profile.resumeUrl}
        />

        <ContactSection
          profile={profile}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onDownloadVCard={handleDownloadVCard}
          onDownloadStandaloneHtml={handleDownloadStandaloneHtml}
          onNotify={notify}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#0F172A] dark:bg-[#0B1323] text-slate-300">
        <div className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 sm:px-8 py-8 text-xs">
          <p>
            <span className="font-medium text-white">© {new Date().getFullYear()} {profile.name}</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
            Personal Profile Card
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              <span>Switch to {theme === 'light' ? 'dark' : 'light'}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Edit Profile
            </button>
            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              className="text-[var(--accent-on-dark)] hover:text-white transition-colors cursor-pointer font-medium"
            >
              Export index.html
            </button>
          </div>
        </div>
      </footer>

      <EditProfileDrawer
        open={editOpen}
        onClose={() => setEditOpen(false)}
        profile={profile}
        onChange={setProfile}
        onReset={handleResetProfile}
      />

      <ShareExportModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        profile={profile}
        onDownloadVCard={handleDownloadVCard}
        onDownloadStandaloneHtml={handleDownloadStandaloneHtml}
        onNotify={notify}
      />

      {/* Live status toast */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 transition-all duration-200 ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        {toastMessage && (
          <div className="rounded-lg border border-white/10 bg-[#0F172A] dark:bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-white shadow-xl whitespace-nowrap">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}
