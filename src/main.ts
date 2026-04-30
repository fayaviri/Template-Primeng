import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

applyThemeBeforeAngular();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

function applyThemeBeforeAngular(): void {
  const root = document.documentElement;
  root.classList.add('app-booting');

  const primaryMap: Record<string, string> = {
    '#10b981': '16,185,129',
    '#3b82f6': '59,130,246',
    '#8b5cf6': '139,92,246',
    '#f43f5e': '244,63,94',
    '#f59e0b': '245,158,11',
    '#06b6d4': '6,182,212'
  };

  const surfaceMap: Record<string, any> = {
    slate: {
      light: { surface: '#f5f7fb', card: 'rgba(255,255,255,0.92)', cardStrong: '#ffffff', panel: '#f8fafc', border: 'rgba(15,23,42,0.08)', text: '#0f172a', textMuted: '#64748b' },
      dark: { surface: '#0b1120', card: 'rgba(15,23,42,0.92)', cardStrong: '#111827', panel: '#0f172a', border: 'rgba(148,163,184,0.18)', text: '#e5eefb', textMuted: '#94a3b8' }
    },
    stone: {
      light: { surface: '#f7f6f3', card: 'rgba(255,255,255,0.9)', cardStrong: '#ffffff', panel: '#fafaf9', border: 'rgba(41,37,36,0.1)', text: '#1c1917', textMuted: '#78716c' },
      dark: { surface: '#151312', card: 'rgba(28,25,23,0.92)', cardStrong: '#1c1917', panel: '#292524', border: 'rgba(168,162,158,0.18)', text: '#fafaf9', textMuted: '#d6d3d1' }
    },
    zinc: {
      light: { surface: '#f6f6f7', card: 'rgba(255,255,255,0.92)', cardStrong: '#ffffff', panel: '#fafafa', border: 'rgba(39,39,42,0.1)', text: '#18181b', textMuted: '#71717a' },
      dark: { surface: '#0f0f10', card: 'rgba(24,24,27,0.94)', cardStrong: '#18181b', panel: '#27272a', border: 'rgba(161,161,170,0.18)', text: '#fafafa', textMuted: '#d4d4d8' }
    }
  };

  let state: any = {};
  try {
    state = JSON.parse(localStorage.getItem('sistema-base-theme') || '{}');
  } catch {
    state = {};
  }

  const primary = typeof state.primary === 'string' ? state.primary : '#10b981';
  const rgb = primaryMap[primary] || '16,185,129';
  const surfaceName = typeof state.surface === 'string' ? state.surface : 'slate';
  const dark = Boolean(state.dark);
  const palette = (surfaceMap[surfaceName] || surfaceMap['slate'])[dark ? 'dark' : 'light'];

  root.style.setProperty('--brand-primary', primary);
  root.style.setProperty('--brand-primary-rgb', rgb);
  root.style.setProperty('--brand-soft', `rgba(${rgb}, 0.12)`);
  root.style.setProperty('--brand-soft-strong', `rgba(${rgb}, 0.18)`);
  root.style.setProperty('--brand-border', `rgba(${rgb}, 0.28)`);
  root.style.setProperty('--brand-hover', `rgba(${rgb}, 0.08)`);

  root.style.setProperty('--app-surface', palette.surface);
  root.style.setProperty('--app-card-bg', palette.card);
  root.style.setProperty('--app-card-strong', palette.cardStrong);
  root.style.setProperty('--app-panel-bg', palette.panel);
  root.style.setProperty('--app-soft-bg', palette.panel);
  root.style.setProperty('--app-border', palette.border);
  root.style.setProperty('--app-text', palette.text);
  root.style.setProperty('--app-text-muted', palette.textMuted);

  root.style.setProperty('--p-primary-color', primary);
  root.style.setProperty('--p-primary-contrast-color', '#ffffff');
  root.style.setProperty('--p-primary-hover-color', primary);
  root.style.setProperty('--p-primary-active-color', primary);

  document.body?.classList.toggle('app-dark', dark);
}
