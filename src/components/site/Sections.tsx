import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import {
  ArrowRight, Check, ChevronDown, Building2, Rocket, Quote,
} from "lucide-react";
import { BlueprintHero } from "./BlueprintHero";
import { Reveal } from "./Reveal";
import { ServiceGraphic } from "./ServiceGraphics";
import { ResultsCycle } from "./ResultsCycle";

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 type-section-title">{title}</h2>
      {children && <p className="mt-4 type-body-large text-muted-foreground">{children}</p>}
    </Reveal>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-32 pt-36 md:pb-40 md:pt-48">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12 lg:gap-20">
        <div>
          <motion.h1 className="max-w-2xl type-display" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
            AI Transformation, <span className="text-lavender">Made Simple</span>
          </motion.h1>
          <motion.p className="mt-8 max-w-xl type-body-large leading-8 text-muted-foreground" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
            Productivity as a service for small and medium businesses and founder-led companies.{"\u00a0"}
            <br />
            We close technology gaps with strategic transformation, forward deployed engineering, and working software your team will own and grow with.
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
            <Link to="/" hash="contact" className="group inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3.5 type-small font-medium text-primary-foreground transition-colors hover:bg-primary-glow">
              Get a free AI Diagnostic <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/" hash="how-we-work" className="rounded-md px-1 py-3 type-small font-medium text-foreground underline decoration-border underline-offset-8 transition-colors hover:text-lavender">See how we work</Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <BlueprintHero />
        </motion.div>
      </div>
    </section>
  );
}

const steps = [
  { t: "AI Diagnostic", d: "Free 2-week AI Diagnostic where Raptor Labs partners with your team to identify and plan high-value use cases and strategic transformation opportunities for your business." },
  { t: "Strategy", d: "Strategic discovery designed to uncover and develop new processes and ways of working that will transform your business, including AI education sessions." },
  { t: "AI Transformation", d: "AI Transformation engagements to modernize, connect, and enhance your systems, or custom-develop new products." },
  { t: "Operate & Scale", d: "The work doesn't end, we partner with you to continuously scale your business past the pilot phase and into the growth phase." },
];

export function SuccessModel() {
  const [active, setActive] = useState(0);
  return (
    <section id="how-we-work" className="relative scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="How we work" title="The Raptor Labs Success Model">Four stages, one partner: from the first diagnostic to growth at scale.</SectionHead>
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block" aria-hidden />
          <motion.div className="absolute left-0 top-7 hidden h-px bg-gradient-to-r from-primary to-magenta lg:block" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} aria-hidden />
          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.15}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`group h-full w-full text-left transition-all duration-300 ${active === i ? "-translate-y-1" : ""}`}
                >
                  <span className={`relative z-10 flex size-14 items-center justify-center rounded-2xl border font-mono type-small transition ${active === i ? "border-primary-glow bg-primary text-primary-foreground shadow-[0_0_30px_-4px_var(--primary)]" : "border-border bg-card text-lavender"}`}>
                    0{i + 1}
                  </span>
                  <div className={`mt-6 h-[calc(100%-5rem)] rounded-2xl border p-6 transition ${active === i ? "border-primary/70 bg-accent/60" : "border-border bg-card"}`}>
                    <h3 className="type-card-title">{s.t}</h3>
                    <p className="mt-3 type-small text-muted-foreground">{s.d}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.3} className="mx-auto mt-10 max-w-5xl text-center">
          <p className="type-body italic text-muted-foreground">Raptor Labs serves as a strategic, transparent partner. Our engineers work alongside your team. Every skill, decision, data point, and product made belongs to your team.</p>
        </Reveal>
      </div>
    </section>
  );
}

const industries = [
  "Health-tech",
  "Startups",
  "Fintech",
  "Private equity",
  "Venture capital",
  "Wealth management",
  "Management consulting",
  "Home nursing",
  "Manufacturing & operations",
  "Sales teams",
  "Professional services",
];
const audiences = [
  { icon: Building2, t: "Small → Medium Businesses", body: ["Our established SMB clients often need assistance in automating manual workflows, connecting their systems into one transparent and accurate view, modernizing legacy systems, and putting stalled projects into daily use.", "Raptor Labs brings a transparent partnership to help accelerate strategic technology transformation in these businesses."] },
  { icon: Rocket, t: "Emerging Founder-led Companies", body: ["Our emerging founder-led clients bring innovative and exciting ideas to life, but often need guidance on where to start and how.", "Raptor Labs provides senior product and engineering support for emerging founders to bring their vision to life."] },
];

export function Industries() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="industries" className="scroll-mt-20 border-y border-border bg-background py-32 md:py-40" aria-labelledby="industries-title">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
          <h2 id="industries-title" className="max-w-2xl type-section-title">Who we partner with and build for</h2>
          <p className="type-small text-muted-foreground md:pt-2">Case studies launching soon</p>
        </div>
        <div className="mt-14 md:mt-20">
          <ul aria-label="Industries we build for" className="flex flex-wrap gap-x-5 gap-y-4 md:gap-x-7 md:gap-y-6">
            {industries.map((industry) => (
              <li key={industry} className="flex max-w-full items-baseline gap-5 md:gap-7">
                <span className="min-w-0 type-section-title font-normal leading-relaxed">{industry}</span>
                <span aria-hidden="true" className="type-section-title font-normal text-muted-foreground/50">/</span>
              </li>
            ))}
            <li className="flex max-w-full items-baseline">
              <span className="min-w-0 type-section-title font-normal leading-relaxed text-muted-foreground">Your team next</span>
            </li>
          </ul>
        </div>
        <div className="mt-16 border-t border-border pt-8 md:mt-20">
          <div className="grid gap-x-12 md:grid-cols-2">
            {audiences.map((a, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={a.t} delay={i * 0.15}>
                  <motion.div layout className="overflow-hidden border-b border-border">
                    <button type="button" aria-expanded={isOpen} aria-controls={`aud-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 text-left">
                      <a.icon className="size-5 text-lavender" aria-hidden="true" />
                      <span className="min-w-0 type-card-title">{a.t}</span>
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown className="size-5 text-muted-foreground" /></motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div id={`aud-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
                          <div className="space-y-3 pb-6 pl-9">
                            {a.body.map((p, j) => (
                              <motion.p key={p} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + j * 0.12 }} className={j === 1 ? "text-foreground" : "text-muted-foreground"}>{p}</motion.p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { t: "AI workflows", d: "A repeatable piece of your team's work, rebuilt so AI does most of it and a person reviews what matters." },
  { t: "AI skill creation", d: "Packaged instructions and tools that let your AI workspace do a specific job the way your team does it." },
  { t: "Custom software", d: "Purpose-built applications for the cases where a workflow is not enough." },
  { t: "Systems integration", d: "The tools you already run, sharing data with each other." },
  { t: "Workflow automation", d: "Notifications, approvals, and handoffs that used to depend on someone remembering." },
  { t: "Embedded AI talent", d: "A Raptor Labs engineer embedded in your team to accelerate your roadmap." },
];

const results = [
  { t: "Confidence across the team", d: "Give your people the training to use and own the systems." },
  { t: "Time back", d: "Reduce manual coordination and repetitive work." },
  { t: "Faster go-to-market", d: "Launch services and customer pitches sooner." },
  { t: "Faster ROI", d: "Put working software to use in weeks." },
  { t: "Accelerated growth", d: "Handle more work without adding headcount." },
];

export function WhatWeDo() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="what-we-do" className="relative scroll-mt-20 py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Capabilities" title="What we do" />
            <Reveal delay={0.15} className="mt-8 max-w-md border-l-2 border-primary pl-6">
              <p className="type-body text-muted-foreground">AI enablement runs through every engagement. We build new products, accelerate your roadmap, and train your team to use and own the technology.</p>
            </Reveal>
          </div>

          <div className="min-w-0 border-t border-border">
            {services.map((s, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={s.t} delay={i * 0.05}>
                  <motion.div layout className="border-b border-border">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group grid w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-4 py-7 text-left md:grid-cols-[3rem_minmax(0,1fr)_auto] md:py-8"
                    >
                      <span className="pt-1 font-mono type-caption text-lavender">0{i + 1}</span>
                      <span className="min-w-0">
                        <h3 className="type-card-title transition-colors group-hover:text-lavender">{s.t}</h3>
                        <p className="mt-3 max-w-xl type-small leading-6 text-muted-foreground">{s.d}</p>
                      </span>
                      <motion.span className="pt-1" animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown className="size-5 text-muted-foreground" /></motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div id={`service-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                          <div className={i === 3 ? "min-w-0 pb-8" : "min-w-0 pb-8 pl-12 pr-8 md:pl-16"}><ServiceGraphic index={i} /></div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-32 border-t border-border pt-14 md:mt-40">
          <Reveal>
            <p className="eyebrow">The results</p>
            <h2 className="mt-4 type-section-title">What changes for your team</h2>
          </Reveal>
          <div className="mt-12">
            <ResultsCycle results={results} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const reducedMotion = useReducedMotion();
  const comparisonVariants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 24 },
    visible: (order: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : order * 0.75 },
    }),
  };
  return (
    <section id="why-us" className="scroll-mt-20 border-y border-border bg-background py-32 md:py-40" aria-label="Productivity as a service">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="The model" title={<>Making traditional services sensible{"\u00a0"}<br />for a new age</>} />
        <motion.div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <motion.article custom={0} variants={comparisonVariants} aria-labelledby="traditional-title" className="border-t border-border pt-7">
              <p className="type-caption font-mono text-muted-foreground">01 / THE CONVENTIONAL APPROACH</p>
              <h3 id="traditional-title" className="mt-4 type-card-title text-muted-foreground">Traditional technology services</h3>
              <ul className="mt-8 text-muted-foreground">
                {["Billed by the hour and the headcount", "Delivers a plan for you to carry out", "Results arrive months later, if at all"].map((x) => (
                  <li key={x} className="flex gap-3 border-b border-border py-5 type-body"><span className="mt-2.5 size-1.5 shrink-0 bg-muted-foreground/50" aria-hidden="true" />{x}</li>
                ))}
              </ul>
          </motion.article>
          <motion.article custom={1} variants={comparisonVariants} aria-labelledby="raptor-comparison-title" className="border-t border-primary pt-7">
              <p className="type-caption font-mono text-lavender">02 / PRODUCTIVITY AS A SERVICE</p>
              <h3 id="raptor-comparison-title" className="mt-4 type-card-title">Raptor Labs</h3>
              <ul className="mt-8">
                {["Priced on the output you receive", "The team that plans it also builds it", "Working software from the first sprint"].map((x) => (
                  <li key={x} className="flex gap-3 border-b border-border py-5 type-body">
                    <Check className="mt-1 size-5 shrink-0 text-lavender" aria-hidden="true" />{x}
                  </li>
                ))}
              </ul>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}

export function Mission() {
  return (
    <section className="dot-grid relative overflow-hidden py-32">
      <div className="glow-orb absolute -right-20 bottom-0 size-[560px]" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="eyebrow">Our mission</p>
          <Quote className="mt-4 size-12 fill-primary-glow text-primary-glow" aria-hidden />
          <blockquote className="mt-6 type-quote italic">
            Most companies are ready to use AI long before their systems and teams are ready to support it. We close that gap with <span className="text-gradient font-normal">productivity as a service</span>, so the technology pays off and your people trust it.
          </blockquote>
          <p className="eyebrow mt-10 text-lavender">THE PARTNERS OF RAPTOR LABS</p>
        </Reveal>
      </div>
    </section>
  );
}
