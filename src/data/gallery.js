import officeMain from '../assets/STUDIO/studio-office-main.png'
import officeWide from '../assets/STUDIO/studio-office-wide.png'
import specializations from '../assets/STUDIO/studio-specializations.png'
import logoDetail from '../assets/STUDIO/studio-logo-detail.png'

/**
 * Galería del estudio.
 * Fotografías reales del Estudio Jurídico Baez / Ortega / Bien.
 * Cada item admite encuadre individual mediante `aspect`, `objectPosition`
 * y disposición en el grid mediante `className` (col-span).
 */
export const gallery = [
  {
    id: 'g1',
    src: officeWide,
    alt: 'Vista amplia del interior del Estudio Jurídico Baez / Ortega / Bien en Eldorado, Misiones',
    caption: 'Nuestro estudio',
    className: 'sm:col-span-2 lg:col-span-2',
    aspect: 'aspect-[16/9]',
    objectPosition: 'object-top',
  },
  {
    id: 'g2',
    src: specializations,
    alt: 'Cartel con las especializaciones y servicios del Estudio Jurídico Baez / Ortega / Bien',
    caption: 'Especialidades y servicios',
    aspect: 'aspect-[5/4]',
  },
  {
    id: 'g4',
    src: logoDetail,
    alt: 'Interior del Estudio Jurídico Baez / Ortega / Bien en Eldorado, Misiones',
    caption: 'Espacio de atención',
  },
  {
    id: 'g3',
    src: officeMain,
    alt: 'Detalle del logo del Estudio Jurídico Baez / Ortega / Bien',
    caption: 'Identidad del estudio',
    className: 'sm:col-span-2 lg:col-span-2',
    aspect: 'aspect-[4/3]',
  },
]