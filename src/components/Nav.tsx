import { Link, NavLink, useLocation } from 'react-router-dom'
import { BRAND, NAV_LINKS } from '../content/constants'

function SectionLink({ label, hash }: { label: string; hash: string }) {
  const location = useLocation()
  const to = location.pathname === '/' ? `/${hash}` : `/${hash}`

  return (
    <Link
      to={to}
      className="text-sm text-slate-300 hover:text-white"
      aria-label={label}
    >
      {label}
    </Link>
  )
}

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-midnight-950/50 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group inline-flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-white/10">
            <img
              src="/zenith-logo.png"
              alt="Zenith logo"
              className="h-full w-full scale-110 object-cover"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) =>
            item.type === 'section' ? (
              <SectionLink key={item.label} label={item.label} hash={item.hash} />
            ) : (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  [
                    'text-sm hover:text-white',
                    isActive ? 'text-white' : 'text-slate-300',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center rounded-xl bg-velocity-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(99,163,255,0.35)] transition hover:bg-velocity-400"
          >
            {BRAND.primaryCta}
          </Link>
        </div>
      </div>
    </header>
  )
}
