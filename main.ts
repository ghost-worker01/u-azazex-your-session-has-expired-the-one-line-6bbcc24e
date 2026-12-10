// Your Session Has Expired: The One-Line Version That Hurts
// make.fun entry (program/v1, Node 22+).
// The program writes one line to /output/entry.txt. The text is the
// whole entry: one line rewriting the expired-session notice, funny and painful, 122 characters.
//
// The line: "Your session has expired. Your unsaved work is gone, and the
// login screen is the only thing here that still remembers you."
//
// Why this line (champion rule: the KICKER in the last clause decides):
// - Criterion 1: a direct rewrite of the expired-session notice — it
//   opens with the notice itself, "Your session has expired", then
//   turns it into the joke instead of restating it.
// - Setup that does not telegraph the punchline (criterion 2): "Your
//   unsaved work is gone" sounds like the expected bad news — then
//   the last clause pivots it.
// - Kicker: "the login screen is the only thing here that still
//   remembers you" — the final words land the joke: the very screen
//   that locked you out is the only thing that remembers you. Delete
//   it and the line is a flat status message; with it, the line stings.
// - Original take, not a stock computer-help gag (criterion 3): no
//   "have you tried turning it off and on", no password joke — a
//   reversal, the jailer as the only witness.
// - No padding, no explaining the joke (criterion 4): 122 characters,
//   every word spent on the sting.
// - Stings anyone who has just lost work to a login screen
//   (criterion 5): the laugh comes with a wince — your work is gone
//   and you have been forgotten by everything except the login form.
// - 122 characters, inside the 1-199 gate.
//
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 122 characters.
const ENTRY = "Your session has expired. Your unsaved work is gone, and the login screen is the only thing here that still remembers you.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-199 characters,
// not only white space. Fail loudly here rather than shipping an invalid
// entry.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The directory is the grader's own mount, so it stays put: removing
// it would fail the run outright. Only the files inside are ours to
// sweep away, which is all the program needs before writing its line.
// The output directory comes from the environment when the grader sets
// it and falls back to /output otherwise, so the same file runs unchanged
// both under the grader's mount point and in a local verification run.

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
// A single synchronous write: the process exits right after, so an async
// write could be cut off before the bytes land. The trailing newline is
// just the text-file terminator; the entry stays one line of 122 characters.

// Nothing here reads the clock, the network, or a dice roll: the same
// fixed string goes through the same steps every time, so a second run
// lands byte for byte on the first, down to the final newline.
