import { motion, useReducedMotion } from "framer-motion";
import blueprintPaper from "@/assets/blueprint-paper-skyline.webp";
import finishedTower from "@/assets/skyline-finished.webp";

const imageWidth = 1104;
const imageHeight = 1472;

export function BlueprintHero() {
  const reduce = useReducedMotion();
  const buildDelay = 1.4;
  const buildDuration = 4.5;

  return (
    <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
      <div className="hero-fade absolute inset-0">
        <motion.img
          data-testid="hero-blueprint-paper"
          src={blueprintPaper}
          alt="An architectural blueprint on cobalt drafting paper transforming into a finished glass skyline at night"
          width={imageWidth}
          height={imageHeight}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 1 }}
        />
        <motion.img
          data-testid="hero-finished-tower"
          src={finishedTower}
          alt=""
          aria-hidden="true"
          width={imageWidth}
          height={imageHeight}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ clipPath: reduce ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: reduce ? 0 : buildDuration, delay: reduce ? 0 : buildDelay, ease: [0.65, 0, 0.35, 1] }}
        />
        {!reduce && (
          <motion.div
            data-testid="hero-construction-line"
            aria-hidden="true"
            className="absolute inset-x-[12%] h-px bg-lavender"
            initial={{ top: "100%", opacity: 0 }}
            animate={{ top: "0%", opacity: [0, 0, 0.75, 0.75, 0] }}
            transition={{
              duration: buildDuration,
              delay: buildDelay,
              ease: [0.65, 0, 0.35, 1],
              times: [0, 0.25, 0.32, 0.85, 1],
            }}
          />
        )}
      </div>
    </div>
  );
}
