import type { AccentKey, ProfileData, ThemeMode } from '../types/profile';
import { getInitials } from '../data/defaultProfile';

const ACCENT_HEX: Record<AccentKey, { light: string; dark: string; lightText: string; darkText: string }> = {
  cobalt: { light: '#1D4ED8', dark: '#2563EB', lightText: '#1D4ED8', darkText: '#60A5FA' },
  teal: { light: '#0F766E', dark: '#0D9488', lightText: '#0F766E', darkText: '#5EEAD4' },
  graphite: { light: '#1E293B', dark: '#3B82F6', lightText: '#1E293B', darkText: '#93C5FD' },
  cinnabar: { light: '#9F1239', dark: '#E11D48', lightText: '#9F1239', darkText: '#FB7185' },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function safeHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return '#';
}

export function formatDisplayUrl(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}

export function formatLocalTime(timeZone: string, date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for restricted iframe contexts
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function buildVCard(profile: ProfileData): string {
  const parts = profile.name.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ');
  const skillList = profile.skills.map((s) => s.name).filter(Boolean).join(', ');
  const note = `${profile.bio}${skillList ? ` Skills: ${skillList}.` : ''}`;
  const primaryUrl = profile.website || profile.linkedin || profile.github;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,
    `FN:${escapeVCard(profile.name)}`,
    `TITLE:${escapeVCard(profile.role)}`,
    profile.email ? `EMAIL;TYPE=INTERNET:${escapeVCard(profile.email)}` : '',
    profile.phone ? `TEL;TYPE=CELL:${escapeVCard(profile.phone)}` : '',
    profile.location ? `ADR;TYPE=HOME:;;${escapeVCard(profile.location)};;;;` : '',
    primaryUrl ? `URL:${escapeVCard(safeHref(primaryUrl))}` : '',
    profile.linkedin ? `X-SOCIALPROFILE;TYPE=linkedin:${escapeVCard(safeHref(profile.linkedin))}` : '',
    profile.github ? `X-SOCIALPROFILE;TYPE=github:${escapeVCard(safeHref(profile.github))}` : '',
    `NOTE:${escapeVCard(note)}`,
    'END:VCARD',
  ].filter(Boolean);

  return lines.join('\r\n');
}

export function slugifyName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'profile-card'
  );
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildStandaloneHtml(profile: ProfileData, initialTheme: ThemeMode): string {
  const palette = ACCENT_HEX[profile.accent] || ACCENT_HEX.cobalt;
  const initials = escapeHtml(getInitials(profile.name));
  const safeName = escapeHtml(profile.name);
  const safeRole = escapeHtml(profile.role);
  const safeBio = escapeHtml(profile.bio);
  const safeLocation = escapeHtml(profile.location);
  const safeEmail = escapeHtml(profile.email);
  const safePhone = escapeHtml(profile.phone);
  const vcardJson = JSON.stringify(buildVCard(profile)).replace(/</g, '\\u003c');
  const emailJson = JSON.stringify(profile.email).replace(/</g, '\\u003c');
  const vcardFileJson = JSON.stringify(`${slugifyName(profile.name)}.vcf`).replace(/</g, '\\u003c');
  const timezoneJson = JSON.stringify(profile.timezone).replace(/</g, '\\u003c');

  const skillsHtml = profile.skills
    .map(
      (skill, idx) => `
        <article class="skill">
          <div class="skill-head">
            <span class="skill-idx">0${idx + 1}</span>
            <span class="skill-meta">${escapeHtml(skill.years)} · ${escapeHtml(skill.category)}</span>
          </div>
          <h3>${escapeHtml(skill.name)}</h3>
          <p>${escapeHtml(skill.summary)}</p>
          <div class="skill-tools">${escapeHtml(skill.tools)}</div>
          ${
            skill.projectUrl
              ? `<a class="demo-link" href="${escapeHtml(safeHref(skill.projectUrl))}" target="_blank" rel="noopener noreferrer">Open ${escapeHtml(skill.projectTitle.split('—')[0].trim())} Demo ↗</a>`
              : ''
          }
        </article>`
    )
    .join('\n');

  const projectsHtml = profile.experience
    .map(
      (proj) => `
        <div class="proj-row">
          <div>
            <strong>${escapeHtml(proj.role)}</strong>
            <div class="proj-sub">${escapeHtml(proj.company)} · ${escapeHtml(proj.location)}</div>
          </div>
          <p class="proj-desc">${escapeHtml(proj.summary)}</p>
          ${
            proj.url
              ? `<a class="demo-link" href="${escapeHtml(safeHref(proj.url))}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
              : ''
          }
        </div>`
    )
    .join('\n');

  const linksHtml = [
    profile.website
      ? `<a href="${escapeHtml(safeHref(profile.website))}" target="_blank" rel="noopener noreferrer">${escapeHtml(formatDisplayUrl(profile.website))}</a>`
      : '',
    profile.github
      ? `<a href="${escapeHtml(safeHref(profile.github))}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : '',
    profile.linkedin
      ? `<a href="${escapeHtml(safeHref(profile.linkedin))}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
      : '',
  ]
    .filter(Boolean)
    .join(' <span aria-hidden="true">·</span> ');

  return `<!doctype html>
<html lang="en"${initialTheme === 'dark' ? ' class="dark"' : ''}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeName} — ${safeRole}</title>
  <meta name="description" content="${safeName} — ${safeRole}. ${safeBio}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #EEF2F6;
      --surface: #FFFFFF;
      --border: #CBD5E1;
      --border-soft: #E2E8F0;
      --ink: #0F172A;
      --muted: #475569;
      --accent: ${palette.light};
      --accent-text: ${palette.lightText};
      --accent-contrast: #FFFFFF;
      --control-bg: #E2E8F0;
    }
    html.dark {
      --bg: #090F1B;
      --surface: #111A2C;
      --border: #273652;
      --border-soft: #1E2B42;
      --ink: #F8FAFC;
      --muted: #94A3B8;
      --accent: ${palette.dark};
      --accent-text: ${palette.darkText};
      --accent-contrast: #FFFFFF;
      --control-bg: #1E293B;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: var(--bg);
      color: var(--ink);
      font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
      transition: background 180ms ease, color 180ms ease;
    }
    .card {
      width: 100%;
      max-width: 920px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-top: 5px solid var(--accent);
      border-radius: 20px;
      box-shadow: 0 20px 44px -22px rgba(15, 23, 42, 0.25);
      padding: clamp(24px, 5vw, 44px);
    }
    .top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border-soft);
    }
    .meta {
      font-size: 13px;
      color: var(--muted);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-variant-numeric: tabular-nums;
    }
    .toggle {
      display: inline-flex;
      background: var(--control-bg);
      padding: 4px;
      border-radius: 10px;
      gap: 4px;
    }
    .toggle button {
      border: 0;
      background: transparent;
      color: var(--muted);
      font: 600 13px/1 "Plus Jakarta Sans", sans-serif;
      padding: 8px 14px;
      border-radius: 7px;
      cursor: pointer;
    }
    .toggle button[aria-pressed="true"] {
      background: var(--accent);
      color: var(--accent-contrast);
    }
    .hero {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
      padding: 28px 0 18px;
    }
    .avatar {
      width: 84px;
      height: 84px;
      border-radius: 18px;
      background: #0F172A;
      display: grid;
      place-items: center;
      font: 700 28px/1 "Bricolage Grotesque", sans-serif;
      color: #93C5FD;
      flex-shrink: 0;
    }
    h1 {
      margin: 0;
      font: 700 clamp(2rem, 5vw, 2.75rem)/1.05 "Bricolage Grotesque", sans-serif;
      letter-spacing: -0.02em;
    }
    .role {
      margin: 8px 0 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--accent-text);
    }
    .bio {
      margin: 0 0 28px;
      max-width: 68ch;
      font-size: 15px;
      line-height: 1.65;
      color: var(--muted);
    }
    .skills {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
      padding: 24px 0;
      border-top: 1px solid var(--border-soft);
      border-bottom: 1px solid var(--border-soft);
    }
    @media (max-width: 760px) {
      .skills { grid-template-columns: 1fr; }
    }
    .skill-head {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 8px;
    }
    .skill-idx {
      font-family: "JetBrains Mono", monospace;
      color: var(--accent-text);
      font-weight: 500;
    }
    .skill h3 {
      margin: 0 0 6px;
      font: 700 17px/1.25 "Bricolage Grotesque", sans-serif;
    }
    .skill p {
      margin: 0 0 10px;
      font-size: 13.5px;
      line-height: 1.55;
      color: var(--muted);
    }
    .skill-tools {
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 10px;
    }
    .demo-link {
      display: inline-block;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--accent-text);
      text-decoration: none;
    }
    .demo-link:hover { text-decoration: underline; }
    .projects { padding: 24px 0; border-bottom: 1px solid var(--border-soft); }
    .section-kicker {
      margin: 0 0 14px;
      font-size: 12px;
      font-weight: 600;
      color: var(--accent-text);
    }
    .proj-row {
      padding: 12px 0;
      border-top: 1px solid var(--border-soft);
    }
    .proj-row:first-of-type { border-top: 0; padding-top: 0; }
    .proj-sub { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
    .proj-desc { margin: 6px 0; font-size: 13.5px; line-height: 1.55; color: var(--muted); }
    .edu { padding: 20px 0; border-bottom: 1px solid var(--border-soft); font-size: 14px; }
    .edu strong { display: block; margin-bottom: 4px; }
    .edu span { color: var(--muted); font-size: 13px; }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-top: 24px;
    }
    .btn-row { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn {
      font: 600 14px/1 "Plus Jakarta Sans", sans-serif;
      padding: 12px 18px;
      border-radius: 10px;
      cursor: pointer;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
    }
    .btn-primary {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--accent-contrast);
    }
    .links {
      font-size: 13.5px;
      color: var(--muted);
    }
    .links a { color: var(--accent-text); font-weight: 600; text-decoration: none; }
    .links a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <main class="card">
    <div class="top">
      <div class="meta">${safeLocation}${safePhone ? ` · ${safePhone}` : ''} · <span id="clock">--:--</span></div>
      <div class="toggle" role="group" aria-label="Color theme">
        <button type="button" id="btn-light" aria-pressed="false">Light</button>
        <button type="button" id="btn-dark" aria-pressed="false">Dark</button>
      </div>
    </div>
    <section class="hero">
      <div class="avatar" aria-hidden="true">${initials}</div>
      <div>
        <h1>${safeName}</h1>
        <p class="role">${safeRole}</p>
      </div>
    </section>
    <p class="bio">${safeBio}</p>
    <section class="skills" aria-label="Three technical skills">
      ${skillsHtml}
    </section>
    ${
      profile.experience.length > 0
        ? `<section class="projects" aria-label="Featured projects">
            <p class="section-kicker">Featured Projects</p>
            ${projectsHtml}
          </section>`
        : ''
    }
    <section class="edu" aria-label="Education">
      <p class="section-kicker">Education</p>
      <strong>${escapeHtml(profile.education.degree)}</strong>
      <span>${escapeHtml(profile.education.institution)} · ${escapeHtml(profile.education.expected)}</span>
    </section>
    <div class="actions">
      <div class="btn-row">
        <button type="button" class="btn btn-primary" id="copy-email">Copy Email</button>
        <button type="button" class="btn" id="save-vcard">Save vCard</button>
      </div>
      <div class="links">${linksHtml || safeEmail}</div>
    </div>
  </main>
  <script>
    (function () {
      var root = document.documentElement;
      var btnLight = document.getElementById('btn-light');
      var btnDark = document.getElementById('btn-dark');
      function applyTheme(mode) {
        root.classList.toggle('dark', mode === 'dark');
        btnLight.setAttribute('aria-pressed', String(mode === 'light'));
        btnDark.setAttribute('aria-pressed', String(mode === 'dark'));
        try { localStorage.setItem('profile_card_theme', mode); } catch (e) {}
      }
      var saved = null;
      try { saved = localStorage.getItem('profile_card_theme'); } catch (e) {}
      applyTheme(saved || (root.classList.contains('dark') ? 'dark' : 'light'));
      btnLight.addEventListener('click', function () { applyTheme('light'); });
      btnDark.addEventListener('click', function () { applyTheme('dark'); });

      var clockEl = document.getElementById('clock');
      function updateClock() {
        try {
          clockEl.textContent = new Intl.DateTimeFormat('en-US', {
            timeZone: ${timezoneJson},
            hour: '2-digit', minute: '2-digit', hour12: true
          }).format(new Date());
        } catch (e) {
          clockEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
      }
      updateClock();
      setInterval(updateClock, 30000);

      var copyBtn = document.getElementById('copy-email');
      copyBtn.addEventListener('click', function () {
        var email = ${emailJson};
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done).catch(fallback);
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = email;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
        function done() {
          copyBtn.textContent = 'Email Copied';
          setTimeout(function () { copyBtn.textContent = 'Copy Email'; }, 2000);
        }
      });

      document.getElementById('save-vcard').addEventListener('click', function () {
        var blob = new Blob([${vcardJson}], { type: 'text/vcard;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = ${vcardFileJson};
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    })();
  </script>
</body>
</html>`;
}
