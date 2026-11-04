import type { ThemeDef } from 'charpente'

const TAIL = 'M96 62C84 84 56 104 26 128L44 134L52 122L62 128C76 112 90 92 104 68Z'
const LOOP = 'M97 54C80 22 46 6 22 14C4 20 6 44 26 56C46 66 78 62 97 56Z'
const SHADE = 'M92 53C78 32 52 22 34 26C24 30 28 44 42 52C58 58 78 58 92 55Z'
const KNOT = 'M88 50C88 44 112 44 112 50C116 58 112 68 100 68C88 68 84 58 88 50Z'

const parcel = (ribbon: string, shade: string): string => {
  const half = `<path d="${TAIL}"/><path d="${LOOP}"/><path d="${SHADE}" fill="${shade}" opacity=".42"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140"><defs><linearGradient id="r" x2=".85" y2="1"><stop stop-color="#fff3d6"/><stop offset=".34" stop-color="${ribbon}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs><g fill="url(#r)">${half}<g transform="translate(200) scale(-1 1)">${half}</g><path d="${KNOT}"/></g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const pattern = (color: string, path: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42"><path d="${path}" fill="none" stroke="${color}" stroke-width="1.1"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const fir = 'M8 36L31 7M12 31L8 22M16 26L10 18M20 21L16 13M24 16L22 9M13 30L24 29M17 25L28 24M21 20L33 18M26 14L35 12'
const flake = 'M21 8V34M10 15L32 27M10 27L32 15M17 12L21 16L25 12M17 30L21 26L25 30'
const paper = (ground: string, ribbon: string, shade: string, motif: string, ink: string): ThemeDef => {
  const bands = `linear-gradient(0deg, transparent 43%, ${shade} 43%, ${ribbon} 49%, ${ribbon} 56%, transparent 56%), linear-gradient(90deg, transparent 45%, ${shade} 45%, ${ribbon} 49%, ${ribbon} 55%, transparent 55%)`
  const base = `linear-gradient(145deg, color-mix(in srgb, ${ground}, white 16%), ${ground})`
  const bow = parcel(ribbon, shade)
  const small = { fill: `${bow}, ${bands}, ${base}`, size: '100% 100%, auto, auto, auto' }
  return {
    tokens: { base: ground, strong: shade, accent: ribbon, shine: 'rgba(255,255,255,.24)' },
    radius: '5px',
    pattern: {
      fill: `${bow}, ${bands}, ${pattern(ink, motif)}, ${base}`,
      size: '100% 100%, auto, auto, 42px 42px, auto',
    },
    paint: { text: small, control: small },
  }
}

export default {
  ...paper('#d3ac76', '#bd2433', '#70121e', fir, '#385837'),
  variants: {
    green: paper('#274e3d', '#dfb765', '#98702d', flake, '#f1dba9'),
    gold: paper('#a62e35', '#e4bd73', '#997037', flake, '#f4dec1'),
    snow: paper('#eee1cb', '#b82b36', '#781724', fir, '#47664d'),
  },
} satisfies ThemeDef
