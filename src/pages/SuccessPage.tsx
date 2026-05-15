import { Link } from 'react-router-dom'
import { BRAND } from '../content/constants'

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-12 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5 text-xl font-semibold text-white">
        ✓
      </div>
      <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Request received
      </h1>
      <p className="text-pretty text-base text-slate-300 sm:text-lg">
        Thanks for reaching out to {BRAND.name}. We’ll review your notes and reply with a
        sprint plan and next steps.
      </p>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/#contact"
          className="inline-flex w-full items-center justify-center rounded-xl bg-velocity-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(99,163,255,0.35)] transition hover:bg-velocity-400 sm:w-auto"
        >
          Back to contact
        </Link>
        <Link
          to="/"
          className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
        >
          Home
        </Link>
      </div>
    </div>
  )
}

