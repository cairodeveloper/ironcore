const projects = [
  {
    name: 'Linha de Montagem Automatizada',
    description: 'Redesenho de uma linha de esteira multiestágio para um fornecedor automotivo — reduzindo a inspeção manual em 80% com controle de qualidade por visão integrada.',
    stack: ['PLC', 'SCADA', 'Python'],
  },
  {
    name: 'Dashboard IoT Industrial',
    description: 'Plataforma de monitoramento unificada que consolida mais de 200 sensores de chão de fábrica em uma visão em tempo real, acelerando decisões operacionais em 3 plantas.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'Sistema de Manutenção Preditiva',
    description: 'Pipeline de ML implantado para reduzir em 60% as paradas não planejadas em tornos CNC, com análise contínua de vibração e assinatura térmica.',
    stack: ['Python', 'TensorFlow', 'InfluxDB'],
  },
  {
    name: 'Módulo ERP de Supply Chain',
    description: 'Módulo de compras e estoque desenvolvido para um fabricante de médio porte, reduzindo o tempo de processamento de pedidos à metade e eliminando registros duplicados de fornecedores.',
    stack: ['React', 'FastAPI', 'PostgreSQL'],
  },
  {
    name: 'Unidade de Controle de Prensa Hidráulica',
    description: 'Sistema de controle embarcado e intertravamento de segurança para uma prensa de 200 toneladas, certificado ISO 13849 PLd para operações de estampagem de alto risco.',
    stack: ['C++', 'Embedded Linux', 'CANbus'],
  },
  {
    name: 'Monitor de Consumo de Energia',
    description: 'Instrumentação de 12 linhas de produção com medição de energia em tempo real, resultando em redução de 15% no consumo de pico via alertas automatizados de balanceamento de carga.',
    stack: ['Node.js', 'InfluxDB', 'Grafana'],
  },
]

import { useInView } from '../hooks/useInView'

export default function Projects() {
  const [headerRef, headerIn] = useInView()
  const [gridRef, gridIn] = useInView()

  return (
    <section className="min-h-screen bg-iron-950 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-16 border-b border-iron-800 pb-8 transition-all duration-500 ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Portfólio
          </span>
          <h1 className="text-6xl font-extrabold tracking-tight text-white">
            PROJETOS
          </h1>
          <p className="mt-4 max-w-xl text-sm text-iron-300">
            Uma seleção de projetos industriais e de engenharia entregues para clientes B2B.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className={`grid gap-6 sm:grid-cols-2 xl:grid-cols-3 transition-all duration-500 delay-150 ${gridIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          {projects.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col border border-iron-700 bg-iron-900 ring-1 ring-inset ring-iron-800 hover:border-accent hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 transition-all duration-300"
            >
              {/* Visual placeholder */}
              <div className="relative h-48 w-full bg-iron-800 border-b border-iron-700 flex flex-col items-center justify-center gap-2 overflow-hidden">
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
                <div className="w-8 h-px bg-accent" />
                <span className="font-mono text-xs tracking-widest text-iron-500 uppercase">
                  Prévia do Projeto
                </span>
                <div className="w-8 h-px bg-accent" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-7 gap-5">
                <div className="flex flex-col gap-3">
                  <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-accent uppercase">
                    {p.name}
                  </h2>
                  <p className="text-sm leading-7 text-iron-200">
                    {p.description}
                  </p>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 bg-iron-800 border border-iron-600 text-iron-300 tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-3 border-t border-iron-800">
                  <a
                    href="#"
                    className="flex-1 text-center text-xs font-mono font-bold tracking-widest uppercase px-4 py-3 bg-accent text-iron-950 hover:bg-amber-400 transition-colors"
                  >
                    Ver Projeto
                  </a>
                  <a
                    href="#"
                    className="flex-1 text-center text-xs font-mono font-bold tracking-widest uppercase px-4 py-3 border border-iron-600 text-iron-300 hover:border-accent hover:text-accent transition-colors"
                  >
                    Código Fonte
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
