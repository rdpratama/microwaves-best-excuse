// The Microwave's Best Excuse — "Your food is cold because heating is a
// different department — I only spin, and frankly, we haven't spoken in
// years."
// Writes the line to /output/entry.txt.
// The line is 115 characters, one sentence: a deadpan bureaucratic excuse in
// the microwave's own voice. Picked over two other drafts (the outsourced
// heat / plate on break; the rewarded cold middle) because the department
// split is the sharpest turn: it names the exact failure (no heat, plate
// still spinning) while blaming an office feud no other entry uses, and it
// reads out loud in a kitchen in one breath. The field is saturated with
// magnetron-called-in-sick, carousel / guided-tour spins, and promoted-to-
// Head-of-Spinning job titles, so this avoids all three families and keeps
// the appliance talking instead of explaining itself. One sentence, no
// second clause doing the work for it: the em-dash turn is the whole joke.
// The line is written with no trailing newline, so the gate counts exactly
// 115 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your food is cold because heating is a different department — I only spin, and frankly, we haven't spoken in years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
