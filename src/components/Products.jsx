const PRODUCTS = [
  {
    id: '01',
    name: 'Fabricação em Aço Estrutural',
    description:
      'Estruturas, vigas e suportes de aço sob medida, projetados para aplicações de alta carga em infraestrutura industrial e civil.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <rect x="4" y="20" width="40" height="8" />
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="24" y1="4" x2="24" y2="20" />
        <line x1="36" y1="4" x2="36" y2="20" />
        <line x1="12" y1="28" x2="12" y2="44" />
        <line x1="24" y1="28" x2="24" y2="44" />
        <line x1="36" y1="28" x2="36" y2="44" />
      </svg>
    ),
  },
  {
    id: '02',
    name: 'Componentes Usinados de Precisão',
    description:
      'Peças usinadas em CNC com tolerâncias micrométricas. Eixos, flanges, carcaças e conjuntos sob medida para sistemas mecânicos críticos.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <circle cx="24" cy="24" r="10" />
        <circle cx="24" cy="24" r="3" />
        <line x1="24" y1="4" x2="24" y2="14" />
        <line x1="24" y1="34" x2="24" y2="44" />
        <line x1="4" y1="24" x2="14" y2="24" />
        <line x1="34" y1="24" x2="44" y2="24" />
        <line x1="9" y1="9" x2="17" y2="17" />
        <line x1="31" y1="31" x2="39" y2="39" />
        <line x1="39" y1="9" x2="31" y2="17" />
        <line x1="17" y1="31" x2="9" y2="39" />
      </svg>
    ),
  },
  {
    id: '03',
    name: 'Sistemas de Tubulação Industrial',
    description:
      'Tubulações de alta pressão, manifolds e soluções de condução de fluidos para petróleo e gás, processamento químico e utilidades.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <line x1="4" y1="18" x2="20" y2="18" />
        <line x1="4" y1="30" x2="20" y2="30" />
        <rect x="20" y="14" width="8" height="20" />
        <line x1="28" y1="24" x2="44" y2="24" />
        <rect x="40" y="18" width="4" height="12" />
        <line x1="24" y1="4" x2="24" y2="14" />
        <line x1="20" y1="4" x2="28" y2="4" />
      </svg>
    ),
  },
  {
    id: '04',
    name: 'Plataformas para Equipamentos Pesados',
    description:
      'Plataformas modulares, grades e estruturas de acesso robustas para mineração, operações offshore e plantas industriais de grande porte.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <rect x="4" y="32" width="40" height="6" />
        <line x1="10" y1="32" x2="10" y2="38" />
        <line x1="20" y1="32" x2="20" y2="38" />
        <line x1="30" y1="32" x2="30" y2="38" />
        <line x1="38" y1="32" x2="38" y2="38" />
        <rect x="10" y="18" width="28" height="14" />
        <line x1="18" y1="18" x2="18" y2="32" />
        <line x1="30" y1="18" x2="30" y2="32" />
        <rect x="18" y="8" width="12" height="10" />
      </svg>
    ),
  },
]

import { useInView } from '../hooks/useInView'

export default function Products() {
  const [headerRef, headerInView] = useInView()
  const [gridRef, gridInView] = useInView()
  return (
    <section className="relative border-b border-iron-800">
      {/* Left rule */}
      <div className="absolute left-6 top-0 h-full w-px bg-iron-800 md:left-24" />
      {/* Right rule */}
      <div className="absolute bottom-0 right-6 top-0 w-px bg-iron-800 md:right-24" />

      <div className="mx-auto max-w-7xl px-8 py-32 md:px-24">
        {/* Section header */}
        <div ref={headerRef} className={`fade-up ${headerInView ? 'in-view' : ''} mb-20 flex items-start justify-between gap-8`}>
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-accent" />
              <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
                Nossos Produtos
              </span>
            </div>
            <h2 className="text-5xl font-bold leading-none tracking-tight text-iron-50 md:text-6xl">
              SOLUÇÕES
              <br />
              <span className="text-iron-500">INDUSTRIAIS</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-loose text-iron-500 md:block">
            Desenvolvidos para ambientes onde falha não é opção. Cada produto é projetado para superar as especificações.
          </p>
        </div>

        {/* Product grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-px bg-iron-800 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map(({ id, name, description, icon }, i) => (
            <div
              key={id}
              className={`fade-up delay-${i + 1} ${gridInView ? 'in-view' : ''} group relative flex flex-col bg-iron-950 p-10 transition-colors duration-300 hover:bg-iron-900`}
            >
              {/* Card number */}
              <span className="mb-10 font-mono text-xs tracking-[0.2em] text-iron-800">
                {id}
              </span>

              {/* Icon */}
              <div className="mb-8 text-iron-600 transition-colors duration-300 group-hover:text-accent">
                {icon}
              </div>

              {/* Name */}
              <h3 className="mb-4 text-xs font-semibold leading-snug tracking-[0.15em] text-iron-100 uppercase">
                {name}
              </h3>

              {/* Description */}
              <p className="mt-auto text-xs leading-loose text-iron-600">
                {description}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
