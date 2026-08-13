import Container from '../components/Container'
import IconBadge from '../components/IconBadge'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { services } from '../data/services'

export default function Services() {
  return (
    <Section id="servicios" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Servicios"
          title="Áreas de práctica y servicios"
          description="Asesoramiento y representación legal para particulares y empresas. Contenido provisional que se ajustará a las especializaciones reales del estudio."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-cards bg-vellum p-6 transition-colors hover:bg-graphite-hairline/60"
            >
              <IconBadge icon={service.icon} gold={service.accent} />
              <h3 className="mt-6 text-subheading leading-snug text-ink">{service.title}</h3>
              <p className="mt-3 flex-1 text-body-sm text-slate">{service.description}</p>
              <a
                href="#contacto"
                className="mt-6 w-fit text-body-sm text-ink underline underline-offset-4 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
              >
                Consultar
              </a>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}