import Button from '../components/Button'
import Container from '../components/Container'
import HeroGraphic from '../components/HeroGraphic'
import { site } from '../config/site'
import Section from '../components/Section'

export default function Hero() {
  return (
    <Section id="inicio" className="relative overflow-hidden">
      <HeroGraphic />
      <Container className="relative flex flex-col items-center pb-24 pt-10 text-center md:pb-36 md:pt-32">
        <p className="text-caption uppercase tracking-[0.24em] text-slate">
          {site.zone} · Argentina
        </p>
        <h1 className="mt-7 max-w-4xl font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] text-ink">
          {site.tagline}
        </h1>
        <p className="mt-4 lg:mt-12 max-w-2xl text-subheading leading-[1.5] text-slate">
          {site.description}
        </p>
        <div className="mt-4 lg:mt-22 flex flex-col items-center gap-6 sm:flex-row">
          <Button href="#contacto">Solicitar consulta</Button>
          <Button href="#servicios" variant="ghost">
            Conocer nuestros servicios
          </Button>
        </div>
      </Container>
    </Section>
  )
}