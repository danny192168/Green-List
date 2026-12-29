import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * GreenList's paper-and-marker theme.
 *
 * The interface is drawn once, on cool newsprint, in dark ink. A single
 * fluorescent green marks the things you can act on, and a warm coral marks
 * deadlines. Both highlighter colours take ink text, never white.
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
  radius: { base: 4, multiplier: 1.25 },
  motion: { tempo: 0.82, character: 'crisp' },
  localTokens: {
    '--gl-paper': '#EFF0E7',
    '--gl-paper-soft': '#F7F7F0',
    '--gl-paper-deep': '#E1E4D6',
    '--gl-ink': '#17201B',
    '--gl-ink-soft': '#4D5A52',
    '--gl-rule': '#C8CCBE',
    '--gl-rule-strong': '#9BA497',
    '--gl-marker': '#C9F16D',
    '--gl-marker-bright': '#D7FA78',
    '--gl-coral': '#FF8A70',
    '--gl-coral-soft': '#FFE2DA',
    '--gl-coral-ink': '#5A1D13',
    '--gl-card-shadow': '2px 2px 0 0 #17201B',
    '--gl-sheet-shadow': '5px 5px 0 0 #17201B',
  },
  tokens: {
    '--color-background-body': '#EFF0E7',
    '--color-background-surface': '#F7F7F0',
    '--color-background-card': '#FBFBF5',
    '--color-background-popover': '#FCFCF7',
    '--color-background-muted': '#E4E6DB',
    '--color-background-inverted': '#17201B',
    '--color-text-primary': '#17201B',
    '--color-text-secondary': '#4D5A52',
    '--color-text-disabled': '#7D877F',
    '--color-text-accent': '#255C3E',
    '--color-accent': '#C9F16D',
    '--color-accent-muted': '#C9F16D66',
    '--color-on-accent': '#13201A',
    '--color-icon-accent': '#255C3E',
    '--color-icon-primary': '#17201B',
    '--color-icon-secondary': '#4D5A52',
    '--color-border': '#D0D4C6',
    '--color-border-emphasized': '#A2AB9D',
    '--color-border-control': '#667269',
    '--color-skeleton': '#D8DBCF',
    '--color-track': '#D8DBCF',
    '--color-shadow': 'rgba(23, 32, 27, 0.14)',
    '--color-overlay': 'rgba(23, 32, 27, 0.48)',
    '--color-overlay-hover': 'rgba(23, 32, 27, 0.06)',
    '--color-overlay-pressed': 'rgba(23, 32, 27, 0.12)',
    '--focus-outline-color': '#255C3E',
  },
  components: {
    button: {
      base: {
        borderRadius: '10px',
        fontWeight: '700',
        letterSpacing: '0.005em',
      },
      'variant:primary': {
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: '#17201B',
        boxShadow: '2px 2px 0 0 #17201B',
      },
      'variant:secondary': {
        borderWidth: '1.5px',
        borderStyle: 'solid',
        borderColor: '#17201B',
      },
    },
    badge: {
      base: {
        borderRadius: '6px',
        fontWeight: '700',
      },
    },
    'text-input': {
      base: {
        borderRadius: '10px',
      },
    },
    'text-area': {
      base: {
        borderRadius: '10px',
      },
    },
    selector: {
      base: {
        borderRadius: '10px',
      },
    },
  },
});

/** GreenList is a single, light, printed world. */
export const colorModes = ['light'] as const;
