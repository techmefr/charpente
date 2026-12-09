import { createComponent, merge, omit } from 'solid-js'
import { dynamic, type JSX } from '@solidjs/web'
import { loadingAttributes } from 'charpente'
import { applyPageLoading } from './apply-page-loading'
import { booleanInert } from './boolean-inert'
import type { CharpenteProps } from './charpente-props'
import { createPageScope } from './create-page-scope'
import { createRevealReady } from './create-reveal-ready'
import { screenReaderStatus } from './screen-reader-status'

export const Charpente = (props: CharpenteProps): JSX.Element => {
  const rest = omit(
    props,
    'loading',
    'tag',
    'theme',
    'motion',
    'delay',
    'stagger',
    'reveal',
    'capture',
    'scope',
    'label',
    'revealMs',
    'children',
    'style',
  )
  const ready = createRevealReady(props)

  let element: HTMLElement | undefined
  const currentElement = () => element
  const page = createPageScope(props, currentElement)
  applyPageLoading(props, currentElement, page, ready)

  const attributes = () =>
    loadingAttributes(
      page()
        ? { loading: false, capture: props.capture }
        : {
            capture: props.capture,
            loading: props.loading ?? false,
            theme: props.theme,
            motion: props.motion,
            delay: props.delay,
            stagger: props.stagger,
            reveal: props.reveal,
          },
    )

  const style = () => {
    const base = typeof props.style === 'object' && props.style !== null ? props.style : {}
    return { ...base, ...attributes().style }
  }

  const Root = dynamic(() => props.tag ?? 'div')

  const root = createComponent(
    Root,
    merge(rest, () => booleanInert(attributes().attributes), {
      ref: (target: HTMLElement) => {
        element = target
      },
      get 'data-charpente-ready'() {
        return ready() && !page() ? '' : undefined
      },
      get style() {
        return style()
      },
      get children() {
        return props.children
      },
    }),
  )

  return [root, () => screenReaderStatus(props)] as unknown as JSX.Element
}
