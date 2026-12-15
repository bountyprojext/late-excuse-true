// Technically True: The Late Excuse Open
// One line, one small debt, seventeen minutes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "Sorry, at 07:44 my toll card came up Rp1,000 short at the Rp10,500 gate; " +
  "the attendant walked it to the top-up booth while 30 cars honked, " +
  "so I paid 17 minutes for that debt.";

// The gate allows at most 180 characters on a single line; fail loudly
// rather than ship an excuse that breaks its own alibi.
if (excuse.includes("\n") || excuse.length > 180) {
  throw new Error(`excuse must be one line of <=180 chars, got ${excuse.length}`);
}

function emit(target: string): string {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, excuse + "\n", "utf8");
  return target;
}

let written: string;
try {
  written = emit("/output/entry.txt");
} catch {
  written = emit(join(process.cwd(), "entry.txt"));
}

console.log(`${excuse} (${excuse.length} chars -> ${written})`);
