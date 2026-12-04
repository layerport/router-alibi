// SPDX-License-Identifier: MIT
// router-alibi — main.ts
//
// Entry for the make.fun bounty "The Router's Alibi".
// The WiFi router speaks for itself: it did not drop the connection at
// the worst possible moment by accident — it heard its owner call the
// neighbour's Wi-Fi faster, so it suggests asking the neighbours for a
// signal instead. One line, written exactly as-is, every run.
//
// Writes the line to /output/entry.txt (or to $MAKEFUN_OUTPUT_DIR/entry.txt
// when that variable is set). Node 22, no dependencies, no randomness,
// no input, no network — the output is byte-identical on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The router's alibi, in its own voice.
const ENTRY =
  "I didn't drop your final boss fight by accident — I heard you call the neighbour's Wi-Fi faster, so go ask them for a signal then.";

// The gate scores /output/entry.txt as valid only when it holds 1 to 140
// characters of non-whitespace text, so refuse to write anything outside
// that range instead of shipping an entry the gate would reject outright.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}

function outputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir !== undefined && dir !== "") {
    return path.join(dir, "entry.txt");
  }
  return "/output/entry.txt";
}

const target = outputFile();
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, ENTRY, "utf8");
