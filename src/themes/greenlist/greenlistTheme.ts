import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * GreenList's Market Green theme.
 *
 * A deep, slightly cool pine carries the brand (header, hero, primary surfaces),
 * warm white keeps long browsing easy on the eyes, and a single lime accent
 * marks the things you can act on. Coral stays reserved for deadlines only.
 * Text on lime is always dark ink; text on pine is white or lime.
 */
export const greenlistTheme = defineTheme({
  name: 'greenlist',
  extends: neutralTheme,
  typography: {
    scale: { base: 15, ratio: 1.2 },
    body: {
      family: 'Public Sans',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    heading: {
      family: 'Archivo',
      fallbacks: '"Helvetica Neue", Arial, sans-serif',
      weight: '800',
      weights: { 1: '900', 2: '800', 3: '800', 4: '700', 5: '700', 6: '700' },
    },
    code: {
      family: 'Archivo',
      fallbacks: '"SF Mono", ui-monospace, monospace',
    },
  },
  radius: { base: 5, multiplier: 1.15 },
  motion: { tempo: 0.9, character: 'crisp' },
  localTokens: {
    '--gl-pine': '#0E4B36',
    '--gl-pine-deep': '#0A3828',
    '--gl-pine-soft': '#E3EFE7',
    '--gl-paper': '#F6F7F0',
    '--gl-card': '#FFFFFF',
    '--gl-ink': '#10231A',
    '--gl-ink-soft': '#52635A',
    '--gl-line': '#DCE5DC',
    '--gl-line-strong': '#BFCDC3',
    '--gl-lime': '#C9F16D',
    '--gl-lime-bright': '#D7FA78',
    '--gl-coral': '#FF8A70',
    '--gl-coral-soft': '#FFE2DA',
    '--gl-coral-ink': '#5A1D13',
    '--gl-shadow-card':
      '0 1px 2px rgba(16, 35, 26, 0.05), 0 8px 20px -12px rgba(16, 35, 26, 0.18)',
    '--gl-shadow-card-hover':
      '0 2px 4px rgba(16, 35, 26, 0.06), 0 18px 32px -16px rgba(16, 35, 26, 0.28)',
    '--gl-shadow-panel':
      '0 1px 2px rgba(16, 35, 26, 0.04), 0 14px 34px -20px rgba(16, 35, 26, 0.22)',
  },
  tokens: {
    '--color-background-body': '#F6F7F0',
    '--color-background-surface': '#FFFFFF',
    '--color-background-card': '#FFFFFF',
    '--color-background-popover': '#FFFFFF',
    '--color-background-muted': '#EEF2EC',
    '--color-background-inverted': '#0E4B36',
    '--color-text-primary': '#10231A',
    '--color-text-secondary': '#52635A',
    '--color-text-disabled': '#86948C',
    '--color-text-accent': '#0E4B36',
    '--color-accent': '#C9F16D',
    '--color-accent-muted': '#C9F16D66',
    '--color-on-accent': '#10231A',
    '--color-icon-accent': '#0E4B36',
    '--color-icon-primary': '#10231A',
    '--color-icon-secondary': '#52635A',
    '--color-border': '#DCE5DC',
    '--color-border-emphasized': '#BFCDC3',
    '--color-border-control': '#6B7C72',
    '--color-skeleton': '#E3EAE3',
    '--color-track': '#DCE5DC',
    '--color-shadow': 'rgba(16, 35, 26, 0.12)',
    '--color-overlay': 'rgba(10, 30, 22, 0.5)',
    '--color-overlay-hover': 'rgba(16, 35, 26, 0.05)',
    '--color-overlay-pressed': 'rgba(16, 35, 26, 0.10)',
    '--focus-outline-color': '#0E4B36',
  },
  components: {
    button: {
      base: {
        borderRadius: '8px',
        fontWeight: '700',
        letterSpacing: '0.005em',
      },
      'variant:primary': {
        // A hairline inner ring keeps the lime button defined on white cards.
        boxShadow: 'inset 0 0 0 1px rgba(14, 75, 54, 0.28)',
      },
      'variant:secondary': {
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#BFCDC3',
      },
    },
    badge: {
      base: {
        borderRadius: '4px',
        fontWeight: '700',
      },
    },
    'text-input': {
      base: {
        borderRadius: '8px',
      },
    },
    'text-area': {
      base: {
        borderRadius: '8px',
      },
    },
    selector: {
      base: {
        borderRadius: '8px',
      },
    },
    'dropdown-menu': {
      base: {
        borderRadius: '12px',
        padding: '6px',
      },
    },
  },
});

/** GreenList is a single, light world. */
export const colorModes = ['light'] as const;
