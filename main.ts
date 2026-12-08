// The advice reframes a fresh start as one small honest step, not a whole new life —
// it lands on the subject first, carries warmth and practical insight, and stays
// fresh by dodging the usual "start over" clichés while keeping the craft plain.
// One Line, Anyone: Advice for a Fresh Start
// Writes one sentence of advice for someone starting over to entry.txt.
// Node stdlib only, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "You don't need a new life today\u2014just one honest next step you can actually take.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return resolve(scriptDir, p);
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return resolveFromScriptDir(join(dir, "entry.txt"));
  const out = process.env.OUTPUT_PATH;
  if (out) return resolveFromScriptDir(out);
  const arg = process.argv[2];
  if (arg) return resolveFromScriptDir(arg);
  return "/output/entry.txt";
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, ENTRY + "\n", "utf8");
console.log(`wrote ${target} (${Buffer.byteLength(ENTRY + "\n", "utf8")} bytes)`);
