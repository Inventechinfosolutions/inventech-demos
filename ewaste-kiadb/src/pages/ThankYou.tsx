import { motion } from "motion/react"
import { ArrowLeft, MapPin } from "@/lib/icons"
import { Floaty } from "@/components/graphics"
import { BRAND, PROJECT } from "@/content/facts"
import { asset } from "@/lib/asset"

const ease = [0.22, 1, 0.36, 1] as const

export function ThankYou({ onBack }: { onBack?: () => void }) {
  return (
    <div className="relative flex h-full min-h-0 flex-1 overflow-hidden bg-linear-to-br from-forest-deep via-forest to-forest-mid">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_420px_at_18%_20%,rgba(210,249,186,0.18),transparent_55%),radial-gradient(640px_380px_at_88%_78%,rgba(47,122,69,0.35),transparent_50%)]" />
      <div className="pointer-events-none absolute -top-16 -right-10 size-[320px] rounded-full bg-mint/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 size-[360px] rounded-full bg-leaf/20 blur-3xl" />
      <img
        src={asset("/ref/decor-leaves.png")}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 w-[220px] opacity-30 select-none"
      />
      <img
        src={asset("/ref/decor-skyline.png")}
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-[8%] h-[90px] w-auto object-contain opacity-25 select-none"
      />

      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[12px] font-semibold text-mint ring-1 ring-white/20 backdrop-blur-sm transition hover:bg-white/18"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
          Back to proposal
        </button>
      ) : null}

      <div className="relative z-10 grid h-full w-full grid-cols-[1.05fr_0.95fr] items-center gap-8 px-14 py-12">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="mb-8 flex flex-col items-start gap-3"
          >
            <img
              src={asset("/ref/inventech-logo-light.png", 5)}
              alt={`${BRAND.name} logo`}
              className="h-28 w-auto max-w-full object-contain object-left drop-shadow-[0_0_18px_rgba(14,165,233,0.45)]"
            />
            <p className="pl-0.5 text-[20px] leading-tight font-semibold tracking-wide text-mint/90">
              {BRAND.legal}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5, ease }}
            className="text-[64px] leading-[0.95] font-bold tracking-tight text-white"
          >
            Thank You
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.45, ease }}
            className="mt-5 max-w-xl text-[18px] leading-8 text-mint/90"
          >
            For considering our proposal for the {PROJECT.title}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.45, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-[13px] font-medium text-mint ring-1 ring-white/15 backdrop-blur-sm">
              <MapPin weight="fill" className="size-4 text-mint" />
              {PROJECT.locationShort}
            </span>
            <span className="text-[14px] font-semibold tracking-wide text-mint/80 italic">
              {BRAND.tagline}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.55, ease }}
          className="relative flex h-full items-center justify-center"
        >
          <motion.div
            className="absolute size-[340px] rounded-full bg-mint/10 blur-2xl"
            animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <Floaty amp={8} duration={5}>
            <img
              src={asset("/ref/earth-logo.png")}
              alt=""
              className="relative z-10 h-[280px] w-auto object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
            />
          </Floaty>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4, ease }}
            className="absolute bottom-16 left-1/2 z-20 -translate-x-1/2 rounded-full bg-forest/80 px-5 py-2 text-[13px] font-semibold tracking-wide text-mint shadow-lg ring-1 ring-mint/25 backdrop-blur-sm"
          >
            {BRAND.tagline}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
