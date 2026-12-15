import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PixelCorner({ className = "" }: { className?: string }) {
  const cells = [
    [1, 0, "bg-primary/70"], [3, 0, "bg-primary-glow/80"], [2, 1, "bg-primary"], [4, 1, "bg-primary-glow/70"],
    [0, 1, "bg-primary/40"], [2, 2, "bg-primary-glow/80"], [3, 2, "bg-magenta"], [1, 3, "bg-primary/50"], [4, 3, "bg-magenta/80"],
  ] as const;
  return (
    <div aria-hidden className={`pointer-events-none absolute grid grid-cols-5 ${className}`}>
      {Array.from({ length: 20 }).map((_, i) => {
        const c = cells.find(([x, y]) => x === i % 5 && y === Math.floor(i / 5));
        return <span key={i} className={`size-6 ${c ? c[2] : ""}`} />;
      })}
    </div>
  );
}
