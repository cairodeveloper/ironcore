const skills = [
  'React', 'Node.js', 'PostgreSQL', 'Python', 'FastAPI',
  'TypeScript', 'TailwindCSS', 'Docker', 'Linux', 'REST APIs',
]

const focuses = [
  'Reduzir paradas não planejadas por meio de automação e sistemas preditivos',
  'Construir interfaces que os operadores realmente usam — claras, rápidas e confiáveis',
  'Escrever código que o próximo engenheiro consiga ler e manter',
  'Definir escopo de projetos para que sejam entregues no prazo e dentro do orçamento',
]

import { useInView } from '../hooks/useInView'

export default function AboutPage() {
  const [headerRef, headerIn] = useInView()
  const [contentRef, contentIn] = useInView()

  return (
    <section className="min-h-screen bg-iron-950 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-16 border-b border-iron-800 pb-8 transition-all duration-500 ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.25em] text-accent uppercase">
            A Empresa
          </span>
          <h1 className="text-6xl font-extrabold tracking-tight text-white">
            SOBRE
          </h1>
          <p className="mt-4 max-w-xl text-sm text-iron-300">
            Empresa de engenharia industrial especializada em automação, sistemas de controle e
            otimização de processos. Construímos sistemas que funcionam de forma confiável em
            condições reais de operação — não apenas em laboratório.
          </p>
        </div>

        <div
          ref={contentRef}
          className={`flex flex-col divide-y divide-iron-800 transition-all duration-500 delay-150 ${contentIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >

          {/* Introduction */}
          <div className="grid gap-8 py-12 sm:grid-cols-[1fr_2fr]">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Quem Somos
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm leading-7 text-iron-200">
                Resolvemos problemas operacionais que custam dinheiro. Seja paradas não planejadas,
                gargalos manuais ou sistemas mantidos por gambiarras —
                identificamos a causa raiz e projetamos uma solução que sustenta.
              </p>
              <p className="text-sm leading-7 text-iron-200">
                Nosso trabalho abrange controle embarcado, software industrial e integração de sistemas.
                Assumimos a responsabilidade do escopo à comissionamento, e mantemos a prestação de contas
                após a entrega.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="grid gap-8 py-12 sm:grid-cols-[1fr_2fr]">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Tecnologias
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((s) => (
                <span
                  key={s}
                  className="font-mono text-xs px-3 py-1.5 bg-iron-900 border border-iron-700 text-iron-300 tracking-wide"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Work Style */}
          <div className="grid gap-8 py-12 sm:grid-cols-[1fr_2fr]">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Como Trabalhamos
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm leading-7 text-iron-200">
                Definimos o problema antes de tocar na solução. Escopo, restrições e
                critérios de sucesso são acordados por escrito antes de qualquer implementação
                — por isso nossos projetos não derivam.
              </p>
              <p className="text-sm leading-7 text-iron-200">
                Prazos são tratados como compromissos firmes. Quando surgem impedimentos,
                os comunicamos cedo com uma proposta de caminho a seguir — não apenas uma atualização de status.
              </p>
            </div>
          </div>

          {/* Focus highlights */}
          <div className="py-12">
          <div className="border border-iron-700 bg-iron-900 p-8">
            <span className="mb-6 block font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Nosso Foco
            </span>
            <ul className="flex flex-col gap-3">
              {focuses.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm leading-6 text-iron-200">
                  <span className="mt-2 block h-1.5 w-1.5 shrink-0 bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          </div>

        </div>
      </div>
    </section>
  )
}
