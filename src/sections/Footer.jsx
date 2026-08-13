import { Facebook, Instagram } from 'lucide-react'
import logopng from '../assets/LOGO/logopng.png'
import Container from '../components/Container'
import { site } from '../config/site'
import { navLinks } from '../data/nav'

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: site.social.instagram.href },
  { icon: Facebook, label: 'Facebook', href: site.social.facebook.href },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-graphite-hairline bg-paper">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div className="max-w-sm">
            <div className="flex items-center">
              <img
                src={logopng}
                alt="Estudio Jurídico Baez / Ortega / Bien"
                className="h-17 w-auto object-contain md:h-20"
              />
            </div>
            <p className="mt-5 text-body text-slate">{site.description}</p>
            <span className="mt-6 inline-flex items-center rounded-list-items border border-graphite-hairline bg-vellum px-4 py-2 text-body-sm text-ink">
              {site.city}, {site.province}
            </span>
          </div>

          <nav aria-label="Navegación del pie de página">
            <h3 className="text-caption uppercase tracking-[0.2em] text-ash">Navegación</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-body text-slate underline-offset-4 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-caption uppercase tracking-[0.2em] text-ash">Contacto</h3>
            <ul className="mt-5 space-y-3 text-body text-slate">
              <li>
                <a href={site.contact.phone.href} className="underline-offset-4 hover:text-ink">
                  {site.contact.phone.display}
                </a>
              </li>
              <li>
                <a href={site.contact.email.href} className="break-all underline-offset-4 hover:text-ink">
                  {site.contact.email.display}
                </a>
              </li>
              <li>
                {site.contact.address.line1}
                <br />
                {site.contact.address.line2}
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: SocialIcon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-graphite-hairline text-ink transition-colors hover:bg-vellum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
                >
                  <SocialIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-graphite-hairline pt-8 sm:flex-row">
          <p className="text-body-sm text-slate">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-body-sm text-slate">
            {site.zone} · Argentina
          </p>
        </div>
      </Container>
    </footer>
  )
}