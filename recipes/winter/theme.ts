import type { ThemeDef } from 'charpente'

const CAP =
  'M0 30C0 14 10 8 24 10C34 4 50 6 58 12C70 4 88 8 98 14C110 6 128 4 140 10C152 6 170 6 178 12C192 10 200 18 200 30' +
  'C200 46 192 56 184 54C178 52 176 42 168 40C156 44 146 38 136 40C124 44 112 38 100 42C88 46 76 38 64 40' +
  'C52 44 40 38 28 40C22 42 22 52 16 54C8 56 0 46 0 30Z'

const image = (body: string, box: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="none">${body}</svg>`)}")`

const fern = 'M3 34V3H35M3 3L32 32M9 9V20M9 9H20M16 16V26M16 16H27M23 23V31M23 23H31'
const frost = image(`<g fill="none" stroke="#fff" stroke-width=".8" opacity=".82"><path d="${fern}"/><path d="${fern}" transform="translate(200 100) rotate(180)"/></g><rect x="1" y="1" width="198" height="98" rx="7" fill="none" stroke="#eef8ff" stroke-opacity=".8"/>`, '0 0 200 100')
const snow = (depth: number): string =>
  image(`<path d="M141 40H148L144.5 66ZM64 40H69L66.5 58Z" fill="#e1eef6"/><path d="${CAP}" fill="#fbfdff"/>`, `0 0 200 ${depth}`)

const ridge = 'M0 -62C36 -72 72 -40 65 -8C55 25 77 52 41 64C16 74 -8 42 -34 48C-70 57 -83 21 -67 -8C-53 -35 -38 -52 0 -62Z'
const contourGroup = (x: number, y: number, rotation: number): string => {
  const rings = Array.from({ length: 12 }, (_, index) => {
    const scale = 0.26 + index * 0.17
    return `<path d="${ridge}" transform="scale(${scale})" vector-effect="non-scaling-stroke"/>`
  }).join('')
  return `<g transform="translate(${x} ${y}) rotate(${rotation})">${rings}</g>`
}
const map = image(
  `<g fill="none" stroke="#7996aa" stroke-opacity=".52">${contourGroup(70, 53, -25)}${contourGroup(307, 127, 28)}${contourGroup(125, 326, 50)}${contourGroup(516, 324, -15)}</g>`,
  '0 0 500 320',
)

const winter = (base: string, strong: string, deepSnow = false): ThemeDef => {
  const surface = `linear-gradient(135deg, ${base}, ${strong})`
  const chip = { fill: surface, style: { boxShadow: `inset 0 ${deepSnow ? 3 : 2}px #f7fbff` } }
  return {
    tokens: { base, strong, shine: 'rgba(255,255,255,.42)' },
    radius: '8px',
    pattern: {
      fill: `${snow(deepSnow ? 270 : 590)}, ${frost}, ${surface}`,
      size: '100% 100%, 100% 100%, auto',
    },
    paint: { text: chip, control: chip },
  }
}

export default {
  ...winter('#adbed2', '#7f94af'),
  variants: {
    snow: winter('#9eafa4', '#687e73', true),
    topo: { ...winter('#adbed2', '#7f94af'), backdrop: `#faf3e7 ${map} center / cover no-repeat` },
  },
} satisfies ThemeDef
