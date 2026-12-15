import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useState } from "react";
import { Users, Clock, Rocket, LineChart, TrendingUp, type LucideIcon } from "lucide-react";
import raptorMark from "@/assets/raptor-mark.png";

const icons: LucideIcon[] = [Users, Clock, Rocket, LineChart, TrendingUp];
const LOOP = 15000; // ms for one full orbit

export function ResultsCycle({ results }: { results: { t: string; d: string }[] }) {
  const reduced = useReducedMotion();
  const n = results.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const angle = useMotionValue(0);
  const rotate = useTransform(angle, (a) => a);

  useAnimationFrame((_, delta) => {
    if (reduced || paused) return;
    const next = (angle.get() + (delta / LOOP) * 360) % 360;
    angle.set(next);
    const idx = Math.floor(((next + 360 / n / 2) % 360) / (360 / n)) % n;
    if (idx !== active) setActive(idx);
  });

  const select = (i: number) => {
    setActive(i);
    angle.set(i * (360 / n));
  };

  const R = 150;
  const current = results[active] ?? { t: "", d: "" };

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
      <div
        className="relative mx-auto aspect-square w-full max-w-[520px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="200" cy="200" r={R} fill="none" stroke="var(--border)" strokeWidth="1" />
          <circle cx="200" cy="200" r={R - 28} fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="2 6" opacity="0.7" />
          <motion.g style={{ rotate, transformOrigin: "200px 200px", transformBox: "view-box" }}>
            {/* trailing arc ending in an arrowhead at the top of the ring */}
            <path d={`M ${200 + R * Math.sin(-1.1)} ${200 - R * Math.cos(-1.1)} A ${R} ${R} 0 0 1 200 ${200 - R}`} fill="none" stroke="var(--primary-glow)" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`M 192 ${200 - R - 8} L 204 ${200 - R} L 192 ${200 - R + 8}`} fill="none" stroke="var(--primary-glow)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </svg>

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="flex size-20 items-center justify-center rounded-full border border-border bg-card sm:size-24">
            <img src={raptorMark} alt="" className="size-12 sm:size-14" />
          </div>
          <p className="mt-3 font-mono type-caption text-muted-foreground">Raptor Labs</p>
        </div>

        {results.map((r, i) => {
          const a = (i * 2 * Math.PI) / n;
          const x = 50 + (R / 4) * Math.sin(a);
          const y = 50 - (R / 4) * Math.cos(a);
          const Icon = icons[i] ?? Users;
          const on = i === active;
          return (
            <button
              key={r.t}
              type="button"
              onClick={() => select(i)}
              onFocus={() => { setPaused(true); select(i); }}
              onBlur={() => setPaused(false)}
              aria-pressed={on}
              aria-label={r.t}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <motion.span
                animate={{ scale: on ? 1.12 : 1 }}
                transition={{ duration: reduced ? 0 : 0.35 }}
                className={`flex size-14 items-center justify-center rounded-full border transition-colors sm:size-16 ${on ? "border-primary-glow bg-primary text-primary-foreground" : "border-border bg-card text-lavender"}`}
              >
                <Icon className="size-6" />
              </motion.span>
              <span className={`absolute left-1/2 top-full mt-2 w-28 -translate-x-1/2 text-center font-mono type-caption transition-colors ${on ? "text-foreground" : "text-muted-foreground"}`}>
                0{i + 1}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0 border-t border-border pt-7" aria-live="polite">
        <p className="font-mono type-caption text-lavender">0{active + 1} / 0{n}</p>
        <motion.div key={active} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.4 }}>
          <h3 className="mt-4 type-card-title">{current.t}</h3>
          <p className="mt-3 type-body text-muted-foreground">{current.d}</p>
        </motion.div>
        <ol className="mt-8 space-y-2">
          {results.map((r, i) => (
            <li key={r.t}>
              <button type="button" onClick={() => select(i)} className={`type-small transition-colors ${i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <span className="mr-3 font-mono type-caption">0{i + 1}</span>{r.t}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
