import { NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Serviços', to: '/services' },
  { label: 'Projetos', to: '/projects' },
  { label: 'Sobre', to: '/about' },
  { label: 'Contato', to: '/contact' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-iron-800 bg-iron-950/90 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="h-6 w-[3px] bg-accent" />
          <span className="font-mono text-base font-semibold tracking-[0.2em] text-iron-50 uppercase">
            Ironcore<span className="text-accent">.</span>
          </span>
        </NavLink>

        {/* Nav links */}
        <nav className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `font-mono text-xs tracking-[0.2em] uppercase transition-colors duration-200 ${
                  isActive ? 'text-iron-100' : 'text-iron-500 hover:text-iron-100'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <NavLink
          to="/contact"
          className="hidden border border-accent px-6 py-2.5 font-mono text-xs tracking-[0.2em] text-accent uppercase transition-colors duration-200 hover:bg-accent hover:text-iron-950 md:block"
        >
          Solicitar Orçamento
        </NavLink>

        {/* Mobile menu icon */}
        <button className="flex flex-col gap-1.5 md:hidden" aria-label="Menu">
          <span className="h-px w-6 bg-iron-300" />
          <span className="h-px w-4 bg-iron-300" />
          <span className="h-px w-6 bg-iron-300" />
        </button>
      </div>
    </header>
  )
}
