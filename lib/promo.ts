import { config } from './config'

/** The sale bar's settings when it should be built into the site, otherwise null. */
function activePromo() {
  const promo = config.promo
  if (!promo?.enabled) return null
  // End of endDate in Pacific standard time.
  const expiresAt = Date.parse(`${promo.endDate}T23:59:59-08:00`)
  if (Date.now() > expiresAt) return null
  return { ...promo, expiresAt, storageKey: `aa-promo-dismissed:${promo.endDate}` }
}

export const promo = activePromo()

/**
 * Runs in <head> before first paint, so a dismissed or expired bar is never
 * drawn and the page does not jump. The site is a static export, so the date
 * check has to happen in the visitor's browser too.
 */
export const promoHeadScript = promo
  ? `try{if(Date.now()>${promo.expiresAt}||localStorage.getItem(${JSON.stringify(promo.storageKey)}))document.documentElement.setAttribute('data-promo-hidden','')}catch(e){}`
  : null
