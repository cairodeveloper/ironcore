import { useInView } from '../hooks/useInView'

export default function ContactPage() {
  const [headerRef, headerIn] = useInView()
  const [formRef, formIn] = useInView()

  return (
    <section className="min-h-screen bg-iron-950 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-16 border-b border-iron-800 pb-8 transition-all duration-500 ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Vamos Trabalhar Juntos
          </span>
          <h1 className="text-6xl font-extrabold tracking-tight text-white">
            CONTATO
          </h1>
          <p className="mt-4 max-w-xl text-sm text-iron-300">
            Conte-nos sobre seu projeto. Vamos analisá-lo e retornar em até
            um dia útil com uma resposta direta e técnica.
          </p>
        </div>

        {/* Split layout */}
        <div
          ref={formRef}
          className={`grid gap-12 lg:grid-cols-[2fr_1fr] transition-all duration-500 delay-150 ${formIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >

          {/* Form */}
          <form className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs tracking-[0.15em] text-accent uppercase">
                Nome
              </label>
              <input
                type="text"
                placeholder="Seu nome completo"
                className="bg-iron-900 border border-iron-700 px-4 py-3.5 text-sm text-iron-100 placeholder-iron-500 focus:border-accent focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs tracking-[0.15em] text-accent uppercase">
                E-mail
              </label>
              <input
                type="email"
                placeholder="seu@empresa.com.br"
                className="bg-iron-900 border border-iron-700 px-4 py-3.5 text-sm text-iron-100 placeholder-iron-500 focus:border-accent focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs tracking-[0.15em] text-accent uppercase">
                Mensagem
              </label>
              <textarea
                rows={6}
                placeholder="Descreva seu projeto, desafio ou o que você precisa..."
                className="bg-iron-900 border border-iron-700 px-4 py-3.5 text-sm text-iron-100 placeholder-iron-500 focus:border-accent focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto font-mono text-xs font-bold tracking-widest uppercase px-10 py-4 bg-accent text-iron-950 hover:bg-amber-300 active:scale-95 transition-all duration-150"
            >
              Enviar Mensagem
            </button>
          </form>

          {/* Alternative contact */}
          <div className="flex flex-col gap-8 pt-1">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Contato Direto
              </span>
              <a
                href="mailto:contact@ironcore.eng"
                className="text-sm text-iron-200 hover:text-accent transition-colors"
              >
                contact@ironcore.eng
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                LinkedIn
              </span>
              <a
                href="#"
                className="text-sm text-iron-200 hover:text-accent transition-colors"
              >
                linkedin.com/company/ironcore-industries
              </a>
            </div>

            <div className="mt-auto border-t border-iron-800 pt-6">
              <p className="text-xs leading-6 text-iron-500">
                Atendemos clientes industriais e de manufatura em todo o Brasil e América do Sul.
                Todas as solicitações são analisadas por um engenheiro sênior.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
