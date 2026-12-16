<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/public/brand/readme-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="site/public/brand/readme-light.svg">
    <img src="site/public/brand/readme-light.svg" alt="charpente — the structure before the content" width="800">
  </picture>
</p>

<p align="center">
  Pure CSS skeleton loaders, shaped by your existing page layout.<br>
  Choose the look, the motion and the timing in one configuration file.
</p>

<p align="center">
  <a href="https://techmefr.github.io/charpente/">Documentation</a> ·
  <a href="https://techmefr.github.io/charpente/playground/">Playground</a> ·
  <a href="https://techmefr.github.io/charpente/themes/">Themes</a> ·
  <a href="https://github.com/techmefr/charpente/blob/main/LICENSE">MIT license</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/charpente"><img src="https://img.shields.io/npm/v/charpente?color=informational" alt="npm version"></a>
  <img src="https://img.shields.io/badge/runtime%20JS-0%20kB-brightgreen" alt="zero runtime JS">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license">
</p>

<p align="center">
  <img src="site/public/readme/demo.gif" alt="A list showing skeleton placeholders, then the loaded content in the same layout" width="560">
</p>

---

## Why Charpente

- **Shaped by your layout**: skeletons follow your real text, images and buttons, so nothing jumps when data arrives.
- **Pure CSS**: generated at build time, no runtime JavaScript to paint or animate.
- **One config file**: themes, motion and timing, with dark mode and seasonal theming.
- **Accessible by default**: wrappers handle `aria-busy` and `inert` for you.

## What makes it different

Many skeleton libraries ask you to draw placeholder shapes yourself and ship JavaScript to render them. Charpente detects the shapes from your page.

| | Hand-built skeletons | Charpente |
| --- | --- | --- |
| Placeholder shapes | Described or duplicated by hand | Detected automatically from your real layout |
| Runtime cost | JavaScript components | CSS generated at build time |
| Look and feel | Configured per component | One config file, 20 themes plus seasonal recipes |
| Frameworks | Often a single one | Vue, React, Svelte, Solid, Preact, Angular, Astro, Blade, React Native and vanilla |

### Compared with other libraries

Read from each project's own documentation in December 2026.

| Library | Where the shapes come from | What paints the skeleton | Frameworks | Built-in looks |
| --- | --- | --- | --- | --- |
| [react-loading-skeleton](https://github.com/dvtng/react-loading-skeleton) | `<Skeleton>` placed by hand, sized to the text style | React component | React | One highlight animation, custom colors |
| [react-content-loader](https://github.com/danilowoz/react-content-loader) | SVG shapes written by hand, five presets | React component | React, React Native | One animation, custom colors |
| [MUI Skeleton](https://mui.com/material-ui/react-skeleton/) | Placed by hand, four variants, can size itself from its children | React component | React | Pulse and wave |
| [boneyard-js](https://github.com/0xGF/boneyard) | Captured from the real DOM in a headless browser at build time | Framework component and a generated registry | React, Preact, Vue, Svelte, Angular, React Native | Pulse, shimmer, solid |
| [auto-skeleton-react](https://github.com/ShanukJ/auto-skeleton) | Measured from the DOM at runtime | React component | React | Pulse and shimmer |
| **Charpente** | Detected from your markup by CSS selectors, optional capture mode | CSS generated at build time | Nine wrappers, vanilla and plain HTML | 20 themes, seven motions |

Where the others are ahead: react-loading-skeleton, react-content-loader and MUI have years of production use and a far larger community, and hand-written SVG gives pixel-exact shapes. Charpente is young; pick it when you want skeletons that follow the page without writing them, and no JavaScript to paint them.

## Looks, motion and timing

<p align="center">
  <img src="site/public/readme/looks.gif" alt="The same list switching between cyberpunk, blueprint, brutalist, aurora, neon and christmas themes" width="520">
</p>

<p align="center">
  <img src="site/public/readme/themes.png" alt="The same loading layout with six very different themes: cyberpunk, blueprint, brutalist, aurora, christmas and neon" width="800">
</p>

<p align="center"><sub>One layout, many looks. Six of them: cyberpunk, blueprint, brutalist, aurora, christmas, neon.</sub></p>

**Motion**: shimmer, pulse, glitch, crt, beam and two border beams, alone or combined, with an optional offset between elements.

<p align="center">
  <img src="site/public/readme/motion.gif" alt="The same skeleton with the shimmer, pulse, pulse with offset and glitch motions" width="520">
</p>

**Themes by date**: `schedule` picks the theme from the calendar, so your loaders follow Valentine&rsquo;s Day, Halloween, Christmas and the seasons without a deploy.

<p align="center">
  <img src="site/public/readme/schedule.gif" alt="The theme changing with the date: Valentine, spring, summer, Halloween, Christmas and New Year" width="520">
</p>

## Works with your stack

| Framework | Package |
| --- | --- |
| Vue, Nuxt | `charpente-vue` |
| React, Next | `charpente-react` |
| Svelte | `charpente-svelte` |
| Solid | `charpente-solid` |
| Preact | `charpente-preact` |
| React Native | `charpente-react-native` |
| Angular | `charpente-angular` |
| Astro | `charpente-astro` |
| Laravel, Livewire | `charpente-blade` |
| Vanilla | `charpente/dom` |
| Plain HTML | `<charpente-loader>` from `charpente/loader` |

### UI libraries tried

| Library | Example |
| --- | --- |
| Tailwind CSS | [`examples/vanilla`](examples/vanilla) |
| Bootstrap | [`examples/ui-bootstrap`](examples/ui-bootstrap) |
| MUI | [`examples/ui-mui`](examples/ui-mui) |
| shadcn/ui | [`examples/ui-shadcn`](examples/ui-shadcn) |
| Vuetify | [`examples/ui-vuetify`](examples/ui-vuetify) |

Every framework has a working setup in [`examples`](examples). Install works with npm, pnpm and bun.

## Quick start

```sh
pnpm add charpente    # or npm install / yarn add / bun add
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import { charpente } from 'charpente/vite'

export default defineConfig({ plugins: [charpente()] })
```

```ts
// entry point
import 'virtual:charpente.css'
```

```html
<section data-charpente-loading aria-busy="true" inert>
  <h2>Team</h2>
  <p>A short introduction to the team.</p>
</section>
```

Remove the attributes when your content is ready.

## Import one theme

Built-in theme names in `theme:` work with the Vite plugin and the CLI (Node build, no JavaScript at runtime). In a browser or React Native, import the theme object instead:

```ts
import { compile } from 'charpente/lite'
import { cyberpunk } from 'charpente/themes'

compile({ themes: { cyberpunk }, defaultTheme: 'cyberpunk' })
```

Only the themes you import end up in your bundle: `compile` goes from 24.2 kB to 14.6 kB minified with one theme, `nativeTheme` from 14.8 kB to 4.2 kB.

## Go further

[Installation guide](https://techmefr.github.io/charpente/getting-started/) ·
[Themes](https://techmefr.github.io/charpente/themes/) ·
[Playground](https://techmefr.github.io/charpente/playground/) ·
[Accessibility](https://techmefr.github.io/charpente/accessibility/)

## Contributing

Charpente is young, and feedback is the most useful contribution.

- **Test it and report back**: try it with your framework, UI library or package manager, and [open an issue](https://github.com/techmefr/charpente/issues) with what worked and what did not.
- **Add a theme**: themes live in [`packages/charpente/src`](packages/charpente/src). Try yours in the playground, then open a pull request.
- **Improve it**: fixes, new motions, wrappers for other frameworks and documentation are all welcome.

This repository is a pnpm workspace.

```sh
pnpm install && pnpm build && pnpm test
```

## License

[MIT](LICENSE)
