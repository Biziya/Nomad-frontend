import { useState } from 'react'
import type { Notify } from '../shared/toasts'

const KEY = 'nomad.previewRole'

function readRole() {
  try {
    return sessionStorage.getItem(KEY) || 'Developer'
  } catch {
    return 'Developer'
  }
}

/** Session-only access preview. Storage failures fall back to memory. */
export function usePreviewRole(notify: Notify) {
  const [role, setRole] = useState(readRole)
  function choose(next: string) {
    try {
      sessionStorage.setItem(KEY, next)
      notify('info', 'Switched to ' + next + ' view.')
    } catch {
      notify('warning', 'Access preview will reset when you reload.')
    }
    setRole(next)
  }
  return [role, choose] as const
}
