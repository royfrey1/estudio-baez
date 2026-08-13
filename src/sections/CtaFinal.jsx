import Button from '../components/Button'
import Container from '../components/Container'
import Section from '../components/Section'
import SectionDivider from '../components/SectionDivider'

export default function CtaFinal() {
  return (
    <Section className="py-20 md:py-32">
      <Container>
        <SectionDivider label="Dale el primer paso" className="mb-16" />
        <div className="text-center">
          <h2 className="mx-auto max-w-3xl text-[clamp(2rem,5vw,3rem)] leading-[1.08] text-ink">
            ¿Necesitás asesoramiento jurídico?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-subheading leading-[1.5] text-slate">
            Contanos tu situación y nos pondremos en contacto con vos.
          </p>
          <Button href="#contacto" className="mt-10">
            Solicitar consulta
          </Button>
        </div>
      </Container>
    </Section>
  )
}