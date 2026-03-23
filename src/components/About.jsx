const VALUES = [
  { label: 'Precisão', body: 'Cada componente sai de nossas instalações dentro da especificação. Tolerância não é sugestão.' },
  { label: 'Durabilidade', body: 'Construímos para décadas, não para trimestres. Nossos padrões superam o que as certificações exigem.' },
  { label: 'Integridade', body: 'Prazos transparentes, engenharia honesta e responsabilidade em cada etapa da produção.' },
  { label: 'Escala', body: 'De protótipos a produção em volume total — o mesmo processo rigoroso se aplica em todas as fases.' },
]

import { useInView } from '../hooks/useInView'

export default function About() {
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()
  return (
    <section className="relative border-b border-iron-800">
      <div className="absolute left-6 top-0 h-full w-px bg-iron-800 md:left-24" />
      <div className="absolute bottom-0 right-6 top-0 w-px bg-iron-800 md:right-24" />

      <div className="mx-auto max-w-7xl px-8 py-32 md:px-24">
        {/* Section label */}
        <div className="mb-20 flex items-center gap-4">
          <span className="h-px w-12 bg-accent" />
          <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">Sobre a Ironcore</span>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-28">

          {/* Left — history */}
          <div ref={leftRef} className={`fade-up ${leftInView ? 'in-view' : ''}`}>
            <h2 className="mb-10 text-5xl font-bold leading-none tracking-tight text-iron-50 md:text-6xl">
              QUATRO DÉCADAS
              <br />
              <span className="text-iron-500">DE TRABALHO DURO.</span>
            </h2>

            <div className="space-y-6 text-sm leading-loose text-iron-400">
              <p>
                A Ironcore Industries foi fundada em 1984 no coração industrial do Brasil. O que começou como uma pequena oficina de fabricação estrutural com doze funcionários cresceu para uma operação multinacional atendendo clientes nos setores de energia, infraestrutura, defesa e manufatura pesada.
              </p>
              <p>
                Nosso primeiro grande contrato — uma série de conjuntos estruturais para uma usina regional — estabeleceu o padrão que mantemos até hoje: entregar no prazo, dentro da especificação, sem atalhos. Esse contrato se tornou uma parceria de uma década. Essas parcerias ainda são a base de como operamos.
              </p>
              <p>
                Hoje, a Ironcore emprega mais de 1.200 engenheiros, técnicos e usinadores em seis unidades. Somos certificados nas normas ISO 9001 e ISO 3834, e nossos sistemas de qualidade são auditados pelos padrões dos setores que atendemos.
              </p>
            </div>

            {/* Timeline markers */}
            <div className="mt-12 flex gap-10 border-t border-iron-800 pt-12">
              {[['1984', 'Fundação'], ['2001', 'Certificação ISO'], ['2014', 'Expansão Global'], ['2024', '40 Anos']].map(([year, event]) => (
                <div key={year}>
                  <div className="font-mono text-sm font-bold text-accent">{year}</div>
                  <div className="mt-1 font-mono text-xs tracking-[0.15em] text-iron-600 uppercase">{event}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — mission + values */}
          <div ref={rightRef} className={`fade-up delay-2 ${rightInView ? 'in-view' : ''}`}>
            {/* Mission statement */}
            <div className="mb-12 border-l-2 border-accent pl-8">
              <p className="text-2xl font-semibold leading-snug text-iron-100">
                "Projetar soluções industriais que durem mais do que os contratos que as originam — e do que as empresas que delas dependem."
              </p>
              <span className="mt-5 block font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                — Missão Ironcore
              </span>
            </div>

            {/* Values */}
            <div className="divide-y divide-iron-800 border-y border-iron-800">
              {VALUES.map(({ label, body }) => (
                <div key={label} className="flex gap-8 py-6">
                  <span className="w-24 shrink-0 font-mono text-xs tracking-[0.15em] text-accent uppercase pt-0.5">
                    {label}
                  </span>
                  <p className="text-sm leading-loose text-iron-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
