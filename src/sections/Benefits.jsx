import Container from '../components/Container'
import IconBadge from '../components/IconBadge'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import SectionDivider from '../components/SectionDivider'
import { benefits } from '../data/benefits'

export default function Benefits() {
  return (
    <Section id="beneficios" className="py-20 md:py-28">
      <Container>
        <SectionDivider label="Por qué elegirnos" className="mb-16" />
        <SectionHeader
          title="Un estudio que trabaja a tu lado"
          description="Valores de trabajo del equipo. Contenido provisional, sin datos verificables hasta tenerlos reales."
        />
        <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="text-center">
              <IconBadge icon={benefit.icon} gold={benefit.accent} className="bg-vellum" size={56} />
              <h3 className="mt-5 text-subheading leading-snug text-ink">{benefit.title}</h3>
              <p className="mt-3 text-body-sm text-slate">{benefit.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}