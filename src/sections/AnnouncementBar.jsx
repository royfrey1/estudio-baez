import Container from '../components/Container'
import { site } from '../config/site'
import { buildWhatsAppUrl } from '../utils/whatsapp'

/** Franja superior color crema (#ffe9bf) — única nota cromática del sistema. */
export default function AnnouncementBar() {
  const whatsappUrl = buildWhatsAppUrl(site.whatsapp.message)

  return (
    <div className="hidden bg-cream-notice md:block">
      <Container className="flex items-center justify-between gap-x-4 gap-y-1 py-2 sm:justify-center sm:gap-x-6">
        <p className="flex min-w-0 items-center gap-2 text-body-sm text-ink sm:gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
          <span className="leading-tight">{site.announcement}</span>
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center rounded-full bg-ink px-3 py-1 text-body-sm text-paper transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 sm:px-4 sm:py-1.5"
        >
          WhatsApp
        </a>
      </Container>
    </div>
  )
}