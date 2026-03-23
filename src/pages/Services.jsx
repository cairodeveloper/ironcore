const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.653-4.655m5.867-3.991.01-.01a2.25 2.25 0 0 1 3.182 3.182l-.01.01-1.768 1.768a2.25 2.25 0 0 1-3.182-3.182l1.768-1.768Z" />
      </svg>
    ),
    title: 'Fabricação Sob Medida',
    description: 'Peças e conjuntos de precisão fabricados conforme suas especificações exatas, do protótipo à produção em série.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859M12 3v8.25m0 0-3-3m3 3 3-3" />
      </svg>
    ),
    title: 'Automação Industrial',
    description: 'Soluções de automação ponta a ponta que aumentam a produtividade, reduzem erros e diminuem custos operacionais.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.653-4.655m5.867-3.991.01-.01a2.25 2.25 0 0 1 3.182 3.182l-.01.01-1.768 1.768a2.25 2.25 0 0 1-3.182-3.182l1.768-1.768Z" />
      </svg>
    ),
    title: 'Manutenção de Equipamentos',
    description: 'Programas de manutenção preventiva e corretiva para maximizar a disponibilidade e prolongar a vida útil dos equipamentos.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605" />
      </svg>
    ),
    title: 'Consultoria de Engenharia',
    description: 'Orientação técnica especializada em otimização de processos, seleção de materiais e projeto de sistemas.',
  },
]

import { useInView } from '../hooks/useInView'

export default function Services() {
  const [headerRef, headerIn] = useInView()
  const [gridRef, gridIn] = useInView()

  return (
    <section className="min-h-screen bg-iron-950 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-16 border-b border-iron-800 pb-8 transition-all duration-500 ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.25em] text-accent uppercase">
            O Que Fazemos
          </span>
          <h1 className="text-6xl font-extrabold tracking-tight text-white">
            SERVIÇOS
          </h1>
          <p className="mt-4 max-w-xl text-iron-300">
            Soluções industriais entregues com precisão e confiabilidade.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className={`grid gap-4 sm:grid-cols-2 transition-all duration-500 delay-150 ${gridIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-iron-900 border border-iron-700 p-6 sm:p-10 hover:bg-iron-800 hover:border-accent hover:shadow-lg hover:shadow-black/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="mb-5 text-accent">{s.icon}</div>
              <h2 className="mb-3 font-mono text-sm font-bold tracking-[0.2em] text-accent uppercase">
                {s.title}
              </h2>
              <p className="text-sm leading-7 text-iron-200">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
