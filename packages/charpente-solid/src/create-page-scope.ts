import { createSignal, onSettled, type Accessor } from 'solid-js'
import { configuredScope } from 'charpente/dom'
import type { CharpenteProps } from './charpente-props'

export const createPageScope = (own: CharpenteProps, element: () => HTMLElement | undefined): Accessor<boolean> => {
  const [configured, setConfigured] = createSignal(false)

  onSettled(() => {
    const target = element()
    if (target) setConfigured(configuredScope(target) === 'page')
  })

  return () => (own.scope === undefined ? configured() : own.scope === 'page')
}
