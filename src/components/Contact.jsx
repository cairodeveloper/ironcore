const CONTACT_INFO = [
  {
    label: 'Sede',
    lines: ['Av. Industrial, 4800', 'São Paulo, SP 04310-000, Brasil'],
  },
  {
    label: 'Vendas & Parcerias',
    lines: ['vendas@ironcore-industries.com.br', '+55 (11) 4000-8200'],
  },
  {
    label: 'Horário Comercial',
    lines: ['Seg – Sex: 07:00 – 18:00 (BRT)', 'Linha de emergência: 24h / 7 dias'],
  },
]

import { useInView } from '../hooks/useInView'

export default function Contact() {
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
          <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">Contato</span>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-28">

          {/* Left — form */}
          <div ref={leftRef} className={`fade-up ${leftInView ? 'in-view' : ''}`}>
            <h2 className="mb-4 text-5xl font-bold leading-none tracking-tight text-iron-50 md:text-6xl">
              SOLICITE
              <br />
              <span className="text-iron-500">UM ORÇAMENTO.</span>
            </h2>
            <p className="mb-12 text-sm leading-loose text-iron-500">
              Descreva os requisitos do seu projeto. Nossa equipe de engenharia responderá em até um dia útil.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    placeholder="João Silva"
                    className="w-full border border-iron-800 bg-iron-900 px-5 py-3.5 text-sm text-iron-100 placeholder-iron-800 outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                    Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Empresa S.A."
                    className="w-full border border-iron-800 bg-iron-900 px-5 py-3.5 text-sm text-iron-100 placeholder-iron-800 outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                  E-mail Corporativo
                </label>
                <input
                  type="email"
                  placeholder="joao@empresa.com.br"
                  className="w-full border border-iron-800 bg-iron-900 px-5 py-3.5 text-sm text-iron-100 placeholder-iron-800 outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs tracking-[0.2em] text-iron-600 uppercase">
                  Detalhes do Projeto
                </label>
                <textarea
                  rows={6}
                  placeholder="Descreva seus requisitos — volume, especificações, prazo, setor..."
                  className="w-full resize-none border border-iron-800 bg-iron-900 px-5 py-3.5 text-sm text-iron-100 placeholder-iron-800 outline-none focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent py-4 font-mono text-xs font-medium tracking-[0.2em] text-iron-950 uppercase transition-colors duration-200 hover:bg-iron-100"
              >
                Solicitar Orçamento
              </button>
            </form>
          </div>

          {/* Right — contact info */}
          <div ref={rightRef} className={`fade-up delay-2 ${rightInView ? 'in-view' : ''} flex flex-col justify-between gap-16 lg:gap-0`}>
            <div>
              <p className="mb-12 text-lg font-semibold leading-snug text-iron-200">
                Trabalhamos exclusivamente com parceiros industriais, equipes de compras e engenheiros de projetos. Não atendemos consumidores finais.
              </p>

              <div className="divide-y divide-iron-800 border-y border-iron-800">
                {CONTACT_INFO.map(({ label, lines }) => (
                  <div key={label} className="flex gap-8 py-7">
                    <span className="w-32 shrink-0 font-mono text-xs tracking-[0.15em] text-accent uppercase pt-0.5">
                      {label}
                    </span>
                    <div className="space-y-1">
                      {lines.map((line) => (
                        <p key={line} className="text-sm leading-relaxed text-iron-400">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust line */}
            <div className="border-l-2 border-iron-800 pl-6">
              <p className="text-xs leading-loose text-iron-600">
                Todas as solicitações são analisadas pela nossa equipe de engenharia antes do encaminhamento. Espere uma resposta técnica qualificada — não um script de vendas.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
