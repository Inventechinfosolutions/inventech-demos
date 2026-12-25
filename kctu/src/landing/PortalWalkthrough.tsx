import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { icons } from "./icons"
import { PortalPreview } from "./PortalPreview"
import { walkthroughCopy, walkthroughRoles } from "./walkthroughData"
import "./walkthrough.css"

gsap.registerPlugin(ScrollTrigger)

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const band = (p: number, start: number, end: number) => {
  const x = clamp01((p - start) / Math.max(0.001, end - start))
  return x * x * (3 - 2 * x)
}

/** Scroll fractions where each step showcases its rich completed state when jumped to manually. */
const STEP_ANCHORS = [0.27, 0.61, 0.94]

function WtIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.85"
      dangerouslySetInnerHTML={{ __html: icons[name] ?? "" }}
    />
  )
}

interface PortalWalkthroughProps {
  role: number
  onRoleChange: (role: number) => void
  motionOn: boolean
  t: (s: string) => string
  run: (action: string) => void
}

export function PortalWalkthrough({ role, onRoleChange, motionOn, t, run }: PortalWalkthroughProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const activeStepRef = useRef(0)
  const pinnedRef = useRef(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [activeStep, setActiveStep] = useState(0)
  const [pinned, setPinned] = useState(false)

  const currentRole = walkthroughRoles[role] ?? walkthroughRoles[0]
  const currentStep = currentRole.steps[activeStep] ?? currentRole.steps[0]

  /** Writes continuous scroll-driven animation variables directly to the section node. */
  const paintVars = useCallback((overall: number, stepIdx: number, stepProgress: number) => {
    const el = sectionRef.current
    if (!el) return
    el.style.setProperty("--p", overall.toFixed(4))
    el.style.setProperty("--sp", stepProgress.toFixed(4))
    el.style.setProperty("--k1", band(stepProgress, 0.0, 0.28).toFixed(4))
    el.style.setProperty("--k2", band(stepProgress, 0.14, 0.44).toFixed(4))
    el.style.setProperty("--k3", band(stepProgress, 0.28, 0.58).toFixed(4))
    el.style.setProperty("--k4", band(stepProgress, 0.42, 0.74).toFixed(4))
    el.style.setProperty("--k5", band(stepProgress, 0.58, 0.88).toFixed(4))
    el.style.setProperty("--bar1", band(stepProgress, 0.22, 0.65).toFixed(4))
    el.style.setProperty("--bar2", band(stepProgress, 0.34, 0.75).toFixed(4))
    el.style.setProperty("--bar3", band(stepProgress, 0.46, 0.85).toFixed(4))
    el.style.setProperty("--line-fill", band(stepProgress, 0.1, 0.82).toFixed(4))
    el.style.setProperty("--otp1", band(stepProgress, 0.28, 0.38).toFixed(4))
    el.style.setProperty("--otp2", band(stepProgress, 0.33, 0.43).toFixed(4))
    el.style.setProperty("--otp3", band(stepProgress, 0.38, 0.48).toFixed(4))
    el.style.setProperty("--otp4", band(stepProgress, 0.43, 0.53).toFixed(4))
    el.style.setProperty("--otp5", band(stepProgress, 0.48, 0.58).toFixed(4))
    el.style.setProperty("--otp6", band(stepProgress, 0.53, 0.63).toFixed(4))
    el.dataset.activeStep = String(stepIdx)
  }, [])

  /** Evaluates whether desktop sticky pinning fits comfortably without clipping. */
  useEffect(() => {
    const computePinned = () => {
      const next = motionOn && window.innerWidth >= 960 && window.innerHeight >= 660
      pinnedRef.current = next
      setPinned(next)
      if (!next) {
        paintVars((activeStepRef.current + 1) / 3, activeStepRef.current, 1)
      }
    }
    computePinned()
    window.addEventListener("resize", computePinned)
    return () => window.removeEventListener("resize", computePinned)
  }, [motionOn, paintVars])

  /** Keeps CSS progress vars in settled final state whenever unpinned. */
  useEffect(() => {
    if (!pinned) {
      paintVars((activeStep + 1) / 3, activeStep, 1)
    }
  }, [pinned, activeStep, role, paintVars])

  /** Binds a single GSAP ScrollTrigger scrub instance for desktop pinning. */
  useEffect(() => {
    const section = sectionRef.current
    if (!section || !pinned) return

    const ctx = gsap.context(() => {
      const syncFromProgress = (progress: number) => {
        const p = clamp01(progress)
        // Split scroll progress cleanly into three equal segments [0..1/3), [1/3..2/3), [2/3..1]
        const stepIdx = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2
        const localRaw = p * 3 - stepIdx
        // Give each step a readable hold window at the end of its segment
        const stepProgress = clamp01(localRaw / 0.86)
        paintVars(p, stepIdx, stepProgress)
        if (stepIdx !== activeStepRef.current) {
          activeStepRef.current = stepIdx
          setActiveStep(stepIdx)
        }
      }

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncFromProgress(self.progress),
        onRefresh: (self) => syncFromProgress(self.progress),
      })

      syncFromProgress(st.progress)
    }, section)

    return () => ctx.revert()
  }, [pinned, paintVars])

  /** Jumps to a specific step, syncing scroll position when pinned. */
  const selectStep = useCallback(
    (stepIdx: number) => {
      const clamped = Math.max(0, Math.min(2, stepIdx))
      const section = sectionRef.current
      if (pinnedRef.current && section) {
        const scrollable = Math.max(0, section.offsetHeight - window.innerHeight)
        const sectionTop = section.getBoundingClientRect().top + window.scrollY
        const targetY = sectionTop + scrollable * STEP_ANCHORS[clamped]
        window.scrollTo({ top: targetY, behavior: "smooth" })
      } else {
        activeStepRef.current = clamped
        setActiveStep(clamped)
        paintVars((clamped + 1) / 3, clamped, 1)
      }
    },
    [paintVars],
  )

  /** Switches role and resets walkthrough cleanly to Step 01. */
  const selectRole = useCallback(
    (nextRole: number) => {
      if (nextRole === role) {
        selectStep(0)
        return
      }
      onRoleChange(nextRole)
      activeStepRef.current = 0
      setActiveStep(0)
      const section = sectionRef.current
      if (pinnedRef.current && section) {
        const rect = section.getBoundingClientRect()
        const scrollable = Math.max(0, section.offsetHeight - window.innerHeight)
        const sectionTop = rect.top + window.scrollY
        // If user is already inside Step 2 or Step 3 of the section, return smoothly to Step 01
        if (rect.top < -scrollable * 0.28) {
          window.scrollTo({ top: sectionTop + scrollable * STEP_ANCHORS[0], behavior: "smooth" })
        } else {
          // Replay Step 01 visual cleanly from current position or anchor
          paintVars(0.27, 0, 1)
        }
      } else {
        paintVars(1 / 3, 0, 1)
      }
    },
    [role, onRoleChange, paintVars, selectStep],
  )

  const handleRoleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = -1
    if (e.key === "ArrowRight") next = (role + 1) % walkthroughRoles.length
    else if (e.key === "ArrowLeft") next = (role + walkthroughRoles.length - 1) % walkthroughRoles.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = walkthroughRoles.length - 1
    if (next >= 0) {
      e.preventDefault()
      selectRole(next)
      tabRefs.current[next]?.focus()
    }
  }

  const handleStepKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = -1
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = Math.min(2, activeStep + 1)
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = Math.max(0, activeStep - 1)
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = 2
    if (next >= 0 && next !== activeStep) {
      e.preventDefault()
      selectStep(next)
      stepRefs.current[next]?.focus()
    }
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`walkthrough ${pinned ? "wt-pinned" : "wt-static"}`}
      aria-labelledby="wt-heading"
    >
      <div ref={pinRef} className="wt-pin">
        <div className="wrap wt-inner">
          {/* Top Header & Role Selection */}
          <div className="wt-header">
            <div className="wt-header-copy">
              <div className="wt-eyebrow">{t(walkthroughCopy.eyebrow)}</div>
              <h2 id="wt-heading">{t(walkthroughCopy.heading)}</h2>
              <p className="wt-lead">{t(walkthroughCopy.description)}</p>
            </div>

            <div
              className="wt-roles"
              role="tablist"
              aria-label={t(walkthroughCopy.roleAriaLabel)}
              onKeyDown={handleRoleKeyDown}
            >
              <span
                className="wt-role-slider"
                aria-hidden="true"
                style={{ transform: `translateX(${role * 100}%)` }}
              />
              {walkthroughRoles.map((r, i) => {
                const selected = i === role
                return (
                  <button
                    key={r.key}
                    ref={(el) => {
                      tabRefs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`wt-tab-${r.key}`}
                    aria-selected={selected}
                    aria-controls={`wt-panel-${r.key}`}
                    tabIndex={selected ? 0 : -1}
                    className={`wt-role-tab ${selected ? "is-active" : ""}`}
                    onClick={() => selectRole(i)}
                  >
                    <WtIcon name={r.icon} />
                    <span>{t(r.shortLabel)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Two-column Interactive Walkthrough Stage */}
          <div
            id={`wt-panel-${currentRole.key}`}
            role="tabpanel"
            aria-labelledby={`wt-tab-${currentRole.key}`}
            className="wt-grid"
          >
            {/* Left column: Step-by-step explanation with golden progress line */}
            <div className="wt-left">
              <div className="wt-role-summary" key={currentRole.key}>
                <p>{t(currentRole.subtitle)}</p>
              </div>

              <div
                className="wt-steps"
                role="group"
                aria-label={t(walkthroughCopy.stepsAriaLabel)}
                onKeyDown={handleStepKeyDown}
              >
                <div className="wt-rail" aria-hidden="true">
                  <i className="wt-rail-fill" />
                </div>

                {currentRole.steps.map((step, i) => {
                  const isActive = i === activeStep
                  const isDone = i < activeStep
                  return (
                    <button
                      key={`${currentRole.key}-${step.num}`}
                      ref={(el) => {
                        stepRefs.current[i] = el
                      }}
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      aria-expanded={isActive}
                      className={`wt-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
                      onClick={() => selectStep(i)}
                    >
                      <span className="wt-step-node" aria-hidden="true">
                        {isDone ? <WtIcon name="circle-check" /> : step.num}
                      </span>
                      <span className="wt-step-body">
                        <span className="wt-step-title">
                          <span className="wt-step-num-inline">{step.num}.</span>
                          {t(step.title)}
                        </span>
                        <span className="wt-step-desc">{t(step.summary)}</span>
                        {isActive && (
                          <span className="wt-benefits">
                            {step.benefits.map((b) => (
                              <span key={b} className="wt-benefit">
                                {t(b)}
                              </span>
                            ))}
                          </span>
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Manual Controls & CTAs */}
              <div className="wt-controls">
                <div className="wt-pager">
                  <button
                    type="button"
                    className="wt-nav-btn"
                    disabled={activeStep === 0}
                    aria-label={t(walkthroughCopy.prev)}
                    onClick={() => selectStep(activeStep - 1)}
                  >
                    <WtIcon name="chevron-left" />
                    <span>{t(walkthroughCopy.prev)}</span>
                  </button>
                  <span className="wt-counter" aria-live="polite">
                    {currentStep.num} / 03
                  </span>
                  <button
                    type="button"
                    className="wt-nav-btn"
                    disabled={activeStep === 2}
                    aria-label={t(walkthroughCopy.next)}
                    onClick={() => selectStep(activeStep + 1)}
                  >
                    <span>{t(walkthroughCopy.next)}</span>
                    <WtIcon name="chevron-right" />
                  </button>
                </div>

                <div className="wt-ctas">
                  <button type="button" className="wt-cta-primary" onClick={() => run(`access${role}`)}>
                    {t(walkthroughCopy.getStarted)}
                    <WtIcon name="arrow" />
                  </button>
                  <button type="button" className="wt-cta-secondary" onClick={() => run(`trip${role}`)}>
                    <WtIcon name="play" />
                    <span>{t(walkthroughCopy.playTour)}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: Animated realistic portal interface */}
            <div className="wt-right">
              <PortalPreview role={currentRole} activeStep={activeStep} t={t} />
              <div className="wt-preview-footer">
                <button type="button" className="wt-guide-link" onClick={() => run(currentStep.actionTarget)}>
                  {t(currentStep.actionLabel)}
                  <WtIcon name="arrow" />
                </button>
                {pinned && (
                  <span className="wt-scroll-cue" aria-hidden="true">
                    {t(walkthroughCopy.scrollHint)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
