import Container from '../components/Container'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { practiceAreas } from '../data/practiceAreas'

export default function PracticeAreas() {
  return (
    <Section id="areas" className="py-20 md:py-28">
      <Container>
        <div className="rounded-large-cards bg-vellum px-6 py-16 md:px-16">
          <SectionHeader
            eyebrow="Especializaciones"
            title="Áreas de práctica"
            description="Asistencia en las principales ramas del derecho, con el objetivo de resolver tu problema concreto."
          />
          <ul className="mt-12 flex flex-col items-center gap-3 md:flex-row md:flex-wrap md:justify-center">
            {practiceAreas.map((area) => (
              <li
                key={area}
                className="w-[88%] rounded-list-items border border-graphite-hairline bg-paper px-6 py-2.5 text-center text-body-sm text-ink md:w-auto md:text-left"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}