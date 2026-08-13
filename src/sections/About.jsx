import Button from '../components/Button'
import Container from '../components/Container'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import SectionDivider from '../components/SectionDivider'
import { site } from '../config/site'
import studioOfficeMain from '../assets/STUDIO/studio-office-main.png'

const highlights = [
  'Estudio jurídico con sede en Eldorado, Misiones.',
  'Atención directa y personalizada de cada caso.',
  'Confidencialidad y compromiso en cada consulta.',
]

export default function About() {
  return (
    <Section id="estudio" className="py-20 md:py-28">
      <Container>
        <SectionDivider label="El Estudio" className="mb-16" />
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              align="left"
              title="Estudio Jurídico Baez / Ortega / Bien"
              description={site.description}
            />
            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="text-body text-slate">
                  <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-ink align-middle" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="#contacto" variant="outline" className="mt-10">
              Contactar al estudio
            </Button>
          </div>

          <figure className="overflow-hidden rounded-cards border border-graphite-hairline bg-vellum shadow-xl-3">
            <img
              src={studioOfficeMain}
              alt="Interior del Estudio Jurídico Baez / Ortega / Bien: escritorio, sillón y logo del estudio"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </Container>
    </Section>
  )
}