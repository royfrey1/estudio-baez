import { Quote } from 'lucide-react'
import Container from '../components/Container'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  return (
    <Section id="testimonios" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Testimonios"
          title="La palabra de nuestros clientes"
          description="Personas que confiaron en el estudio y tuvieron una buena experiencia."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <blockquote
              key={index}
              className="flex flex-col rounded-cards border border-graphite-hairline bg-paper p-7 shadow-xl md:p-8"
            >
              <Quote className="h-6 w-6 shrink-0 text-brand-gold" strokeWidth={1.5} aria-hidden="true" />
              <p className="mt-6 flex-1 font-serif italic text-body leading-[1.6] text-slate">{testimonial.quote}</p>
              <footer className="mt-8 border-t border-graphite-hairline pt-5">
                <cite className="text-body-sm not-italic text-ink">{testimonial.name}</cite>
                {testimonial.service && (
                  <p className="mt-0.5 text-caption text-ash">{testimonial.service}</p>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </Section>
  )
}