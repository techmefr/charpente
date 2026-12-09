import { createEffect, createSignal, type Accessor } from 'solid-js'
import { revealWindow } from 'charpente'
import type { CharpenteProps } from './charpente-props'

export const createRevealReady = (own: CharpenteProps): Accessor<boolean> => {
  const [ready, setReady] = createSignal(false)

  createEffect(
    () => own.loading ?? false,
    (loading, wasLoading) => {
      if (!wasLoading || loading) return
      setReady(true)
      const timer = setTimeout(() => setReady(false), revealWindow(own.revealMs ?? 260, own.reveal))
      return () => clearTimeout(timer)
    },
  )

  return ready
}
