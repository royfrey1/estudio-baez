import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logopng from '../assets/LOGO/logopng.png'
import Button from '../components/Button'
import Container from '../components/Container'
import { site } from '../config/site'
import { navLinks } from '../data/nav'
import { useScrolled } from '../hooks/useScrolled'
import { cx } from '../utils/classNames'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)

  return (
    <header
      className={cx(
        'sticky top-0 z-50 border-b bg-paper transition-colors',
        scrolled ? 'border-graphite-hairline' : 'border-transparent',
      )}
    >
      <Container
        className={cx(
          'flex items-center justify-between gap-6 transition-[height] duration-300 ease-out',
          scrolled ? 'h-[78px]' : 'h-[82px]',
        )}
      >
        <a href="#inicio" aria-label={`${site.name} — volver al inicio`}>
          <img
            src={logopng}
            alt="Estudio Jurídico Baez / Ortega / Bien"
            className={cx(
              'pl-4 w-auto object-contain transition-[height] duration-300 ease-out',
              scrolled ? 'h-16 md:h-18' : 'h-16 md:h-20',
            )}
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-body-sm text-ink underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#contacto">Solicitar consulta</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-vellum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 lg:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <div id="menu-mobile" className="border-t border-graphite-hairline bg-paper lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-body text-ink transition-colors hover:text-black"
              >
                {link.label}
              </a>
            ))}
            <Button href="#contacto" className="mt-4 w-full" onClick={() => setOpen(false)}>
              Solicitar consulta
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}