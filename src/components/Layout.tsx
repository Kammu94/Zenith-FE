import { Outlet, Link, useLocation } from 'react-router-dom'
import Nav from './Nav'
import { BRAND } from '../content/constants'

export default function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-dvh bg-midnight-950 text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-velocity-500/20 blur-3xl" />
        <div className="absolute right-[-12rem] top-[10rem] h-[32rem] w-[32rem] rounded-full bg-electric-500/15 blur-3xl" />
      </div>

      <Nav />

      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-midnight-950/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="text-sm text-slate-400">
            <span className="text-slate-300">{BRAND.name}</span> · Speed without
            compromising quality.
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link
              to={isHome ? '/#contact' : '/#contact'}
              className="text-slate-300 hover:text-white"
            >
              Contact
            </Link>
            <Link to="/privacy" className="text-slate-300 hover:text-white">
              Privacy
            </Link>
            <Link to="/terms" className="text-slate-300 hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

