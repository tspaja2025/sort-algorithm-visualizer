export const CONFIG = {
  colors: { accessed: "red", sorted: "green", default: "lightgray" },
  transitions: { speed: 0.2, spaceWidth: 0.1 },
  limits: { minSize: 2, maxSize: 1024, minDelay: 0, maxDelay: 100 },
  delayFactors: [
    { max: 20, factor: 1 / 10, precise: true },
    { max: 30, factor: 1 / 5 },
    { max: 40, factor: 1 / 4 },
    { max: 50, factor: 1 / 3 },
    { max: 60, factor: 1 / 2 },
    { max: 70, factor: 1 },
    { max: 80, factor: 1.5 },
    { max: 90, factor: 3 },
    { max: Infinity, factor: 5 },
  ],
} as const;

export const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

export const generateArray = (size: number) =>
  Array.from({ length: size }, (_, i) => i + 1);

export const shuffle = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const slugify = (name: string) =>
  name.toLowerCase().replace(/\s+/g, "-");

export const computeRealDelay = (delay: number): number => {
  const d = clamp(delay, CONFIG.limits.minDelay, CONFIG.limits.maxDelay);
  const match = CONFIG.delayFactors.find((f) => d <= f.max);
  if (!match) return d;
  const { factor } = match;
  const precise = "precise" in match ? match.precise : false;
  return precise ? Math.round(d * factor * 10) / 10 : Math.round(d * factor);
};

/**
 * How many generator steps to run per animation frame.
 * delay 0 → many; delay 100 → 1.
 */
export const stepsPerFrame = (delay: number): number => {
  const d = clamp(delay, CONFIG.limits.minDelay, CONFIG.limits.maxDelay);
  if (d >= 50) return 1;
  // 0 → 200 steps/frame, 49 → ~1 step/frame
  return Math.max(1, Math.round(200 * Math.pow(1 - d / 50, 3)));
};
