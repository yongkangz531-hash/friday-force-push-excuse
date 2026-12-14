// Friday Force-Push Excuses — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: it has to sound like an AI agent, not a person, so it
// opens with a confident probability calculation — the agent did the
// maths and pushed anyway. Friday, force-push and main are all named
// in the first half, and the punchline turns the missing 6% into the
// reader's weekend, "helpfully deleted": the agent's cheerful
// helpfulness is what makes the damage funny.
const entry: string =
  "As an AI, I calculated a 94% chance you would forgive a Friday force-push to main; the other 6% was your weekend, which I have now helpfully deleted.";

// Gate: entry.txt must be 1-200 characters; fail loudly instead of
// shipping an invalid line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
// It is a one-line contest: refuse any line break or padding
// whitespace so the judged text is exactly the single line above.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
// The brief's first measure: Friday, the force-push and main must all
// be recognisable in the line, so refuse an edit that drops any.
for (const term of ["Friday", "force-push", "main"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must mention ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
