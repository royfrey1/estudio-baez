import {
  Scale,
  HeartHandshake,
  Briefcase,
  Landmark,
  ShieldAlert,
  ScrollText,
  PenLine,
  LifeBuoy,
} from 'lucide-react'

/**
 * Servicios ofrecidos por el estudio.
 * Contenido provisional: reemplazar por la información real proporcionada por el cliente.
 */
export const services = [
  {
    id: 'derecho-civil',
    icon: Scale,
    title: 'Derecho Civil',
    description: 'Asesoramiento y representación en conflictos civiles, contratos y responsabilidad.',
  },
  {
    id: 'derecho-de-familia',
    icon: HeartHandshake,
    title: 'Derecho de Familia',
    description: 'Divorcios, cuota alimentaria, régimen de comunicación y acuerdos familiares.',
  },
  {
    id: 'derecho-laboral',
    icon: Briefcase,
    title: 'Derecho Laboral',
    description: 'Despidos, indemnizaciones, accidentes de trabajo y reclamos al empleador.',
  },
  {
    id: 'derecho-comercial',
    icon: Landmark,
    title: 'Derecho Comercial',
    description: 'Sociedades, contratos comerciales y asuntos de empresas y comercios.',
  },
  {
    id: 'accidentes-e-indemnizaciones',
    icon: ShieldAlert,
    title: 'Accidentes e indemnizaciones',
    description: 'Reclamos por accidentes y resarcimiento de daños y perjuicios.',
  },
  {
    id: 'sucesiones',
    icon: ScrollText,
    title: 'Sucesiones',
    description: 'Trámites sucesorios, testamentos y declaratorias de herederos.',
  },
  {
    id: 'contratos',
    icon: PenLine,
    title: 'Contratos',
    description: 'Redacción, revisión y negociación de contratos civiles y comerciales.',
  },
  {
    id: 'asesoramiento-juridico',
    icon: LifeBuoy,
    title: 'Asesoramiento jurídico',
    description: 'Orientación legal general para particulares y empresas.',
    accent: true,
  },
]
