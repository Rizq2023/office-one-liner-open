// Office One-Liner Open — make.fun entry.
//
// One joke about office life, written to /output/entry.txt.
// The joke: a lunchbox label in the office fridge, a warning count,
// and the person who both issued the warning and broke it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "Someone labelled their lunch 'DO NOT EAT — Dave, 3rd warning'. Dave ate it at 11:40 and relabelled the empty box 'DO NOT EAT — Dave, 4th warning'.";

const GATE_MIN = 1;
const GATE_MAX = 280;

function checkLine(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry is ${text.length} characters, gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 5) {
    throw new Error(`entry has only ${words} words; a one-liner needs more`);
  }
}

function main(): void {
  checkLine(JOKE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = `${dir}/entry.txt`;
  writeFileSync(target, JOKE, "utf8");
  // Read the file back and prove what landed on disk is the joke,
  // byte for byte — the grader reads this file, not the constant.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== JOKE) {
    throw new Error("read-back mismatch: entry.txt differs from the joke");
  }
  checkLine(onDisk);
  console.log(`entry.txt written and verified: ${JOKE.length} characters`);
}

main();
