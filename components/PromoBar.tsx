import Link from 'next/link'
import { QUOTE_CTA } from '@/lib/navigation'
import { promo } from '@/lib/promo'
import { darkVars } from '@/lib/theme-vars'
import { linkAccent } from '@/lib/ui'
import PromoDismiss from './PromoDismiss'

/** Thin dismissible sale bar above the header. Scrolls away; the header stays sticky. */
export default function PromoBar() {
  if (!promo) return null
  return (
    <aside aria-label="Sale" data-promo-bar="" style={darkVars} className="bg-bg text-ink">
      <div className="mx-auto flex max-w-page items-center gap-2 pl-4 pr-1 lg:px-8">
        {/* Left padding on wide screens balances the close button so the text sits centered. */}
        <p className="flex-1 py-2 text-step--1 font-medium lg:pl-11 lg:text-center">
          {promo.message}{' '}
          <Link href={QUOTE_CTA.href} className={`${linkAccent} whitespace-nowrap font-semibold underline`}>
            {promo.linkText}
          </Link>
          .
        </p>
        <PromoDismiss storageKey={promo.storageKey} />
      </div>
    </aside>
  )
}
