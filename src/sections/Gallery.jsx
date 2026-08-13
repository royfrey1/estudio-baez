import { useState } from 'react'
import Container from '../components/Container'
import Lightbox from '../components/Lightbox'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import SectionDivider from '../components/SectionDivider'
import { gallery } from '../data/gallery'
import { cx } from '../utils/classNames'

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <Section id="galeria" className="py-20 md:py-28">
      <Container>
        <SectionDivider label="Instalaciones" className="mb-16" />
        <SectionHeader
          eyebrow="Galería"
          title="Nuestro estudio"
          description="Un recorrido visual por el Estudio Jurídico Baez / Ortega / Bien: el espacio de atención, la identidad del estudio y sus especialidades y servicios."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              className={cx(
                'group relative overflow-hidden rounded-cards border border-graphite-hairline bg-vellum text-left',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2',
                item.className,
              )}
              aria-label={`Ampliar imagen: ${item.alt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={cx(
                  'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                  item.aspect ?? 'aspect-[4/3]',
                  item.objectPosition ?? 'object-center',
                )}
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-ink/45 to-transparent p-4">
                <span className="text-body-sm text-paper">{item.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </Container>

      {active !== null && (
        <Lightbox
          items={gallery}
          index={active}
          onClose={() => setActive(null)}
          onIndexChange={setActive}
        />
      )}
    </Section>
  )
}