import { createEffect, type Accessor } from 'solid-js'
import { setLoading } from 'charpente/dom'
import type { CharpenteProps } from './charpente-props'

export const applyPageLoading = (
  own: CharpenteProps,
  element: () => HTMLElement | undefined,
  page: Accessor<boolean>,
  ready: Accessor<boolean>,
): void => {
  createEffect(
    () => ({
      page: page(),
      loading: own.loading ?? false,
      theme: own.theme,
      motion: own.motion,
      delay: own.delay,
      stagger: own.stagger,
      reveal: own.reveal,
      ready: ready(),
    }),
    ({ page: isPage, ...state }) => {
      const target = element()
      if (!isPage || !target) return
      setLoading(target, { ...state, scope: 'page' })
      return () => setLoading(target, { loading: false, scope: 'page' })
    },
  )
}
