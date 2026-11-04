import { flat } from '../../css'
import type { ThemeDef } from '../../types'

const lines = (color: string): string =>
  `repeating-linear-gradient(to bottom, ${color} 0 0.8lh, transparent 0.8lh 1lh)`

export const coreThemes: Record<string, ThemeDef> = {
  solid: {
    paint: {
      text: {
        fill: lines('var(--charpente-base)'),
        style: { borderRadius: 'var(--charpente-radius)' },
      },
      media: {
        fill: flat('var(--charpente-base)'),
        style: { borderRadius: 'var(--charpente-radius)' },
      },
      control: {
        fill: flat('var(--charpente-base)'),
        style: { borderRadius: 'var(--charpente-radius)' },
      },
      block: {
        fill: flat('var(--charpente-base)'),
        style: { borderRadius: 'var(--charpente-radius)' },
      },
    },
  },
  outline: {
    paint: {
      text: {
        fill: flat('color-mix(in srgb, var(--charpente-base) 12%, transparent)'),
        style: {
          outline: '1px dashed var(--charpente-strong)',
          outlineOffset: '-1.5px',
          borderRadius: 'var(--charpente-radius)',
        },
      },
      media: {
        fill: flat('color-mix(in srgb, var(--charpente-base) 12%, transparent)'),
        style: {
          outline: '1px dashed var(--charpente-strong)',
          outlineOffset: '-1.5px',
          borderRadius: 'var(--charpente-radius)',
        },
      },
      control: {
        fill: flat('color-mix(in srgb, var(--charpente-base) 12%, transparent)'),
        style: {
          outline: '1px dashed var(--charpente-strong)',
          outlineOffset: '-1.5px',
          borderRadius: 'var(--charpente-radius)',
        },
      },
      block: {
        fill: flat('color-mix(in srgb, var(--charpente-base) 12%, transparent)'),
        style: {
          outline: '1px dashed var(--charpente-strong)',
          outlineOffset: '-1.5px',
          borderRadius: 'var(--charpente-radius)',
        },
      },
    },
  },
  dots: { pattern: 'dots' },
  cyberpunk: {
    tokens: { base: '#10142d', strong: '#364879', accent: '#22d3ee', accent2: '#e879f9', shine: 'rgba(125,231,255,.38)' },
    pattern: {
      fill: 'repeating-linear-gradient(0deg, transparent 0 3px, rgba(34,211,238,.06) 3px 4px), linear-gradient(128deg, #121831 15%, #253362 37%, #3689a5 48%, #6857a0 56%, #863d8c 66%, #1a1837 87%)',
      size: 'auto, auto',
    },
    radius: '0',
    style: {
      clipPath: 'polygon(0 min(9px, 22%), min(9px, 22%) 0, 100% 0, 100% calc(100% - min(9px, 22%)), calc(100% - min(9px, 22%)) 100%, 0 100%)',
      boxShadow: 'inset 0 0 0 1px rgba(34,211,238,.64), inset -2px 0 0 var(--charpente-accent2)',
    },
  },
  web: {
    pattern: {
      fill: 'repeating-radial-gradient(ellipse at 22% 65%, transparent 0 9px, color-mix(in srgb, var(--charpente-strong) 65%, transparent) 9px 9.7px, transparent 9.7px 10px), repeating-conic-gradient(from 12deg at 22% 65%, transparent 0 23.5deg, color-mix(in srgb, var(--charpente-strong) 80%, transparent) 23.5deg 24deg), linear-gradient(var(--charpente-base), var(--charpente-base))',
      size: '96px 72px, 96px 72px, auto',
    },
    radius: '8px',
    paint: { text: { style: { borderRadius: '4px' } } },
  },
}
