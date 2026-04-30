import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

interface PrimaryColorOption {
  name: string;
  value: string;
  rgb: string;
}

interface SurfacePalette {
  name: string;
  value: string;
  light: {
    surface: string;
    card: string;
    cardStrong: string;
    panel: string;
    border: string;
    text: string;
    textMuted: string;
  };
  dark: {
    surface: string;
    card: string;
    cardStrong: string;
    panel: string;
    border: string;
    text: string;
    textMuted: string;
  };
}

interface StoredThemeState {
  primary: string;
  surface: string;
  dark: boolean;
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'sistema-base-theme';

  readonly primaryOptions: PrimaryColorOption[] = [
    { name: 'Emerald', value: '#10b981', rgb: '16,185,129' },
    { name: 'Blue', value: '#3b82f6', rgb: '59,130,246' },
    { name: 'Violet', value: '#8b5cf6', rgb: '139,92,246' },
    { name: 'Rose', value: '#f43f5e', rgb: '244,63,94' },
    { name: 'Amber', value: '#f59e0b', rgb: '245,158,11' },
    { name: 'Cyan', value: '#06b6d4', rgb: '6,182,212' }
  ];

  readonly surfaceOptions: SurfacePalette[] = [
    {
      name: 'Slate',
      value: 'slate',
      light: {
        surface: '#f5f7fb',
        card: 'rgba(255,255,255,0.92)',
        cardStrong: '#ffffff',
        panel: '#f8fafc',
        border: 'rgba(15,23,42,0.08)',
        text: '#0f172a',
        textMuted: '#64748b'
      },
      dark: {
        surface: '#0b1120',
        card: 'rgba(15,23,42,0.92)',
        cardStrong: '#111827',
        panel: '#0f172a',
        border: 'rgba(148,163,184,0.18)',
        text: '#e5eefb',
        textMuted: '#94a3b8'
      }
    },
    {
      name: 'Stone',
      value: 'stone',
      light: {
        surface: '#f7f6f3',
        card: 'rgba(255,255,255,0.9)',
        cardStrong: '#ffffff',
        panel: '#fafaf9',
        border: 'rgba(41,37,36,0.1)',
        text: '#1c1917',
        textMuted: '#78716c'
      },
      dark: {
        surface: '#151312',
        card: 'rgba(28,25,23,0.92)',
        cardStrong: '#1c1917',
        panel: '#292524',
        border: 'rgba(168,162,158,0.18)',
        text: '#fafaf9',
        textMuted: '#d6d3d1'
      }
    },
    {
      name: 'Zinc',
      value: 'zinc',
      light: {
        surface: '#f6f6f7',
        card: 'rgba(255,255,255,0.92)',
        cardStrong: '#ffffff',
        panel: '#fafafa',
        border: 'rgba(39,39,42,0.1)',
        text: '#18181b',
        textMuted: '#71717a'
      },
      dark: {
        surface: '#0f0f10',
        card: 'rgba(24,24,27,0.94)',
        cardStrong: '#18181b',
        panel: '#27272a',
        border: 'rgba(161,161,170,0.18)',
        text: '#fafafa',
        textMuted: '#d4d4d8'
      }
    }
  ];

  readonly selectedPrimary = signal<PrimaryColorOption>(this.primaryOptions[0]);
  readonly selectedSurface = signal<SurfacePalette>(this.surfaceOptions[0]);
  readonly darkMode = signal(false);

  constructor() {
    this.restore();
    this.applyTheme();
  }

  setPrimary(color: PrimaryColorOption): void {
    this.selectedPrimary.set(color);
    this.applyTheme();
  }

  setSurface(surface: SurfacePalette): void {
    this.selectedSurface.set(surface);
    this.applyTheme();
  }

  toggleDarkMode(): void {
    this.darkMode.update((value) => !value);
    this.applyTheme();
  }

  isPrimary(color: PrimaryColorOption): boolean {
    return this.selectedPrimary().value === color.value;
  }

  isSurface(surface: SurfacePalette): boolean {
    return this.selectedSurface().value === surface.value;
  }

  private restore(): void {
    const saved = this.document.defaultView?.localStorage.getItem(this.storageKey);
    if (!saved) {
      return;
    }

    try {
      const parsed = JSON.parse(saved) as StoredThemeState;
      const primary = this.primaryOptions.find((item) => item.value === parsed.primary);
      const surface = this.surfaceOptions.find((item) => item.value === parsed.surface);

      if (primary) {
        this.selectedPrimary.set(primary);
      }

      if (surface) {
        this.selectedSurface.set(surface);
      }

      this.darkMode.set(Boolean(parsed.dark));
    } catch {
      this.document.defaultView?.localStorage.removeItem(this.storageKey);
    }
  }

  private persist(): void {
    const state: StoredThemeState = {
      primary: this.selectedPrimary().value,
      surface: this.selectedSurface().value,
      dark: this.darkMode()
    };

    this.document.defaultView?.localStorage.setItem(this.storageKey, JSON.stringify(state));
  }

  private applyTheme(): void {
    const root = this.document.documentElement;
    const body = this.document.body;
    const selectedPalette = this.selectedSurface();
    const palette = this.darkMode() ? selectedPalette.dark : selectedPalette.light;
    const primary = this.selectedPrimary();

    root.style.setProperty('--brand-primary', primary.value);
    root.style.setProperty('--brand-primary-rgb', primary.rgb);
    root.style.setProperty('--brand-soft', `rgba(${primary.rgb}, 0.12)`);
    root.style.setProperty('--brand-soft-strong', `rgba(${primary.rgb}, 0.18)`);
    root.style.setProperty('--brand-border', `rgba(${primary.rgb}, 0.28)`);
    root.style.setProperty('--brand-hover', `rgba(${primary.rgb}, 0.08)`);

    root.style.setProperty('--app-surface', palette.surface);
    root.style.setProperty('--app-card-bg', palette.card);
    root.style.setProperty('--app-card-strong', palette.cardStrong);
    root.style.setProperty('--app-panel-bg', palette.panel);
    root.style.setProperty('--app-soft-bg', palette.panel);
    root.style.setProperty('--app-border', palette.border);
    root.style.setProperty('--app-text', palette.text);
    root.style.setProperty('--app-text-muted', palette.textMuted);

    root.style.setProperty('--p-primary-color', primary.value);
    root.style.setProperty('--p-primary-contrast-color', '#ffffff');
    root.style.setProperty('--p-primary-hover-color', primary.value);
    root.style.setProperty('--p-primary-active-color', primary.value);

    body.classList.toggle('app-dark', this.darkMode());

    this.persist();
  }
}
