import type { CSSProperties } from "react";

/** Stagger for [data-reveal] items. */
export const delay = (ms: number) => ({ "--rl-delay": `${ms}ms` }) as CSSProperties;
