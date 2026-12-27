'use client'

import { focusable } from '@/lib/ui'

export default function PromoDismiss({ storageKey }: { storageKey: string }) {
  return (
    <button
      type="button"
      aria-label="Dismiss sale banner"
      className={`flex h-11 w-11 shrink-0 items-center justify-center text-step-1 text-muted hover:text-ink ${focusable}`}
      onClick={() => {
        document.documentElement.setAttribute('data-promo-hidden', '')
        try {
          localStorage.setItem(storageKey, '1')
        } catch {
          // Storage blocked: the bar stays closed for this visit only.
        }
      }}
    >
      <span aria-hidden="true">&times;</span>
    </button>
  )
}
