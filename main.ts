// Nightshift Tagline Contest — entry program.
// Writes one tagline (under 15 words) to <output>/entry.txt.
// Never deletes the output directory: the grader may mount it as a volume.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = import.meta.dirname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

// Nightshift measures the real x402 agent-payments economy on-chain and
// publishes honest numbers, corrections included. The tagline says exactly
// that, using the brief's own phrase for what it measures, plus the
// public-correction honesty angle.
const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain, and corrects it in public.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TAGLINE, "utf8");
console.log(`Wrote ${TAGLINE.length} chars to ${join(dir, "entry.txt")}`);
console.log(TAGLINE);
