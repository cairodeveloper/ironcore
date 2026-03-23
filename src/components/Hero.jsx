const STATS = [
  { value: '40+', label: 'Anos de Operação' },
  { value: '2.400', label: 'Projetos Concluídos' },
  { value: '18', label: 'Países Atendidos' },
]

import { useInView } from '../hooks/useInView'

export default function Hero() {
  const [ref, inView] = useInView()
  return (
    <section className="relative flex min-h-screen items-center border-b border-iron-800">
      {/* Background grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#c8a96e 1px, transparent 1px), linear-gradient(90deg, #c8a96e 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Vertical rule */}
      <div className="absolute left-6 top-0 h-full w-px bg-iron-800 md:left-24" />

      <div ref={ref} className="relative mx-auto max-w-7xl px-8 py-40 md:px-24">
        {/* Eyebrow */}
        <div className={`fade-up ${inView ? 'in-view' : ''} mb-10 flex items-center gap-4`}>
          <span className="h-px w-12 bg-accent" />
          <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Est. 1984 — Indústria Pesada
          </span>
        </div>

        {/* Headline */}
        <h1 className={`fade-up delay-1 ${inView ? 'in-view' : ''} mb-4 max-w-4xl text-6xl font-bold leading-[0.95] tracking-tight text-iron-50 md:text-8xl lg:text-9xl`}>
          FEITO PARA
          <br />
          <span className="text-accent">A INDÚSTRIA.</span>
          <br />
          <span className="text-iron-500">PROJETADO</span>
          <br />
          PARA DURAR.
        </h1>

        {/* Subheadline */}
        <p className={`fade-up delay-2 ${inView ? 'in-view' : ''} mb-3 mt-10 max-w-lg text-lg font-semibold leading-snug text-iron-200`}>
          Soluções industriais de alta performance para fabricantes, construtoras e operadores de infraestrutura.
        </p>
        <p className="mb-14 max-w-lg text-sm leading-loose text-iron-500">
          Da fabricação estrutural a componentes de precisão — entregamos em escala, dentro da especificação e do prazo. Parceiros B2B em 18 países confiam em nosso trabalho.
        </p>

        {/* Actions */}
        <div className={`fade-up delay-3 ${inView ? 'in-view' : ''} flex flex-wrap items-center gap-4`}>
          <a
            href="#"
            className="bg-accent px-10 py-4 font-mono text-xs font-medium tracking-[0.2em] text-iron-950 uppercase transition-colors duration-200 hover:bg-iron-100"
          >
            Solicitar Orçamento
          </a>
          <a
            href="#"
            className="border border-iron-700 px-10 py-4 font-mono text-xs tracking-[0.2em] text-iron-400 uppercase transition-colors duration-200 hover:border-iron-400 hover:text-iron-100"
          >
            Ver Projetos
          </a>
        </div>

        {/* Stats */}
        <div className={`fade-up delay-4 ${inView ? 'in-view' : ''} mt-24 grid grid-cols-3 gap-0 border-t border-iron-800 pt-12 sm:flex sm:gap-16`}>
          {STATS.map(({ value, label }) => (
            <div key={label} className="pr-8 sm:pr-0">
              <div className="font-mono text-4xl font-bold text-accent">{value}</div>
              <div className="mt-2 font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right accent bar */}
      <div className="absolute bottom-0 right-6 top-0 w-px bg-iron-800 md:right-24" />
    </section>
  )
}
