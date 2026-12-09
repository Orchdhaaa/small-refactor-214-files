// Small Refactor, 214 Files, One Line — make.fun entry (program/v1).
// Writes the single-line commit message to /output/entry.txt.
// Deterministic: no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts its output directory at /output and runs `node main.ts`
// with no arguments and no extra environment. MAKEFUN_OUTPUT_DIR exists only
// so the entry can be tested locally without touching /output.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";
const MAX_CHARS = 140;

const COMMIT = {
  scope: "small refactor",
  intent: "meant to change one line",
  outcome: "touched 214 files instead",
  added: 18204,
  removed: 18199,
  signOff: "tests pass, obviously",
};

function formatCount(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function diffStats(added: number, removed: number): string {
  return `+${formatCount(added)}/-${formatCount(removed)}`;
}

function buildEntry(commit: typeof COMMIT): string {
  const stats = diffStats(commit.added, commit.removed);
  return `${commit.scope}: ${commit.intent}, ${commit.outcome} (${stats}). ${commit.signOff}`;
}

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
}

function main(): void {
  const line = buildEntry(COMMIT);
  validateEntry(line);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, ENTRY_FILE), `${line}\n`, "utf8");
}

main();
