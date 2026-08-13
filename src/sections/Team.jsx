import Container from '../components/Container'
import Section from '../components/Section'
import { team } from '../data/team'

/**
 * Nuestro equipo — cards individuales sobre fondo antracita (#111111).
 * Datos provisionales en src/data/team.js (DEMO PLACEHOLDER).
 */
export default function Team() {
  return (
    <Section id="equipo" className="bg-[#111111] py-20 md:py-28">
      <Container>
        <header className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2.5 text-caption uppercase tracking-[0.22em] text-white/70">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
            Nuestro equipo
          </p>
          <h2 className="mt-5 font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-white md:text-heading-sm">
            Profesionales detrás de cada caso
          </h2>
          <p className="mt-6 text-body leading-[1.6] text-white/70">
            Conocé a los profesionales que integran Estudio Jurídico Baez / Ortega / Bien y acompañan cada caso con
            compromiso, experiencia y atención personalizada.
          </p>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-20 md:grid-cols-2 md:last:*:col-span-2 md:last:*:mx-auto md:last:*:w-[calc(50%-12px)] lg:mx-auto lg:max-w-[900px] lg:grid-cols-3 lg:last:*:col-span-1 lg:last:*:w-auto">
          {team.map((member) => (
            <article
              key={member.id}
              className="flex flex-col overflow-hidden rounded-cards border border-graphite-hairline bg-paper transition-shadow duration-300 hover:border-ink/20 hover:shadow-xl-3"
            >
              <div className="aspect-[3/3] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif font-bold text-subheading leading-snug text-ink">{member.name}</h3>
                <p className="mt-1 text-caption uppercase tracking-[0.16em] text-slate">{member.role}</p>
                <p className="mt-2 text-caption uppercase tracking-[0.14em] text-brand-gold">{member.matricula}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {member.areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-2 rounded-lg bg-vellum px-3 py-1.5 text-body-sm text-ink"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                      {area}
                    </span>
                  ))}
                </div>

                <p className="mt-3.5 text-body-sm leading-[1.6] text-slate">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}