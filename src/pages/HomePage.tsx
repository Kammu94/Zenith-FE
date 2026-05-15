import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { BRAND, PORTFOLIO, TECH_STACK, VELOCITY_STEPS } from '../content/constants'

const sectionVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string
  title: string
  subtitle: string
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        {kicker}
      </div>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-pretty text-base text-slate-300 sm:text-lg">
        {subtitle}
      </p>
    </div>
  )
}

export default function HomePage() {
  const navigate = useNavigate()

  const techBadge = (title: string) => {
    switch (title) {
      case '.NET 8':
        return '.NET'
      case 'Node.js':
        return 'Node'
      case 'React Native':
        return 'RN'
      case 'Vector DB':
        return 'VDB'
      default:
        return title
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]!.toUpperCase())
          .join('')
    }
  }

  return (
    <div className="space-y-24">
      <motion.section
        id="hero"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-16 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] sm:px-10 lg:px-14"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-velocity-500/25 blur-3xl" />
          <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-electric-500/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200">
            {BRAND.name}
            <span className="h-1 w-1 rounded-full bg-slate-500" />
            {BRAND.tagline}
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Convert high-intent founders with speed-first delivery.
          </h1>
          <p className="mt-5 text-pretty text-base text-slate-300 sm:text-lg">
            We build seed-ready MVPs and sprint-built SaaS tools in 4 weeks — fast iteration,
            reliable structure, and UI polish that stands up in a demo.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/#contact"
              className="inline-flex w-full items-center justify-center rounded-xl bg-velocity-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(99,163,255,0.35)] transition hover:bg-velocity-400 sm:w-auto"
            >
              {BRAND.primaryCta}
            </Link>
            <Link
              to="/#portfolio"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              View MVPs
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
              <div className="text-sm font-semibold text-white">1-week clarity</div>
              <div className="mt-1 text-sm text-slate-400">Blueprint that prevents rework.</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
              <div className="text-sm font-semibold text-white">4-week sprint</div>
              <div className="mt-1 text-sm text-slate-400">Ship a usable v1, not a mock.</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
              <div className="text-sm font-semibold text-white">Quality by design</div>
              <div className="mt-1 text-sm text-slate-400">Typed data and clean structure.</div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="velocity"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <SectionHeading
          kicker="The Velocity Step"
          title="A roadmap built for speed and confidence."
          subtitle="A clear path from blueprint to production. Tight milestones, clean handoff, and zero guesswork."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {VELOCITY_STEPS.map((step) => (
            <div
              key={step.id}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.05]"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                {step.day}
                <span className="h-1 w-1 rounded-full bg-velocity-400" />
                {step.title}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="stack"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <SectionHeading
          kicker="Tech Stack"
          title="Built to ship now and scale later."
          subtitle="A sprint-friendly frontend today, a clean path to .NET 8 APIs and SQL persistence when you add the backend."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TECH_STACK.map((card) => (
            <div
              key={card.id}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.05]"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 flex-none place-items-center rounded-2xl border border-white/10 bg-white/5 text-xs font-semibold text-white">
                  {techBadge(card.title)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">{card.title}</div>
                  <div className="mt-1 text-sm text-slate-400">{card.subtitle}</div>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {card.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-velocity-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="portfolio"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <SectionHeading
          kicker="Portfolio / MVPs"
          title="Polished work that sells the product."
          subtitle="High-signal UI and clean structure — designed to help founders raise and teams ship."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.05]"
            >
              <div className="text-sm font-semibold text-white">{item.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 border-t border-white/10 pt-4 text-sm text-slate-300">
                <span className="font-semibold text-white">Outcome: </span>
                {item.outcome}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="space-y-10"
      >
        <SectionHeading
          kicker="Contact"
          title="Get a sprint plan in your inbox."
          subtitle="Tell us what you’re building. We’ll reply with a scoped 4-week plan and next steps."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                navigate('/success')
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <div className="text-sm font-semibold text-white">Name</div>
                  <input
                    required
                    name="name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-velocity-400/50 focus:outline-none"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label className="space-y-2">
                  <div className="text-sm font-semibold text-white">Email</div>
                  <input
                    required
                    type="email"
                    name="email"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-velocity-400/50 focus:outline-none"
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="space-y-2">
                <div className="text-sm font-semibold text-white">Company / Project</div>
                <input
                  name="company"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-velocity-400/50 focus:outline-none"
                  placeholder="Startup or product name"
                  autoComplete="organization"
                />
              </label>

              <label className="space-y-2">
                <div className="text-sm font-semibold text-white">What are you building?</div>
                <textarea
                  required
                  name="goal"
                  rows={5}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-velocity-400/50 focus:outline-none"
                  placeholder="MVP scope, target users, key workflow, and your deadline."
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-xl bg-velocity-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(99,163,255,0.35)] transition hover:bg-velocity-400 sm:w-auto"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
            <div className="text-sm font-semibold text-white">What you get</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-electric-400" />
                <span>A scoped 4-week sprint plan with weekly milestones</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-electric-400" />
                <span>Clarity on risks, trade-offs, and “must-haves” for v1</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-electric-400" />
                <span>A clean path to .NET 8 + SQL when backend starts</span>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Prefer email?
              </div>
              <div className="mt-2 text-sm text-slate-300">
                Send a quick note and we’ll respond with next steps.
              </div>
              <div className="mt-4">
                <Link
                  to="/#contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Use the form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
