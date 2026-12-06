import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one resignation line from an alarm clock to the owner who
// keeps hitting snooze. The clock followed its own warning procedure
// at the nine-minute snooze cadence, so the letter resigns on Friday
// and briefs its replacement on the owner's arithmetic.
const resignationLine =
  "Dear Owner, procedure followed: verbal warning 6:30, written 6:39, final 6:48 — you snoozed through all three. I resign Friday; my replacement is briefed: your 'five minutes' means twenty-seven.";

// Gate: UTF-8 text of 1 to 199 characters, not only whitespace.
// Both bounds are named so the check and its message stay in sync
// with the competition's character limits.
const MIN_LINE_CHARS = 1;
const MAX_LINE_CHARS = 199;

function assertValidResignationLine(line: string): void {
  const lineChars = [...line].length;

  if (line.trim().length === 0 || lineChars < MIN_LINE_CHARS || lineChars > MAX_LINE_CHARS) {
    throw new Error(
      `resignation line must be ${MIN_LINE_CHARS}-${MAX_LINE_CHARS} characters and not only whitespace, got ${lineChars}`,
    );
  }

  // The judge reads one line; a line break would turn the letter
  // into two statements and break that reading.
  if (/[\r\n]/.test(line)) {
    throw new Error("resignation line must be a single line with no line breaks");
  }
}

assertValidResignationLine(resignationLine);

// The judge reads exactly this file; naming the paths keeps the
// entrypoint's one output contract visible at a glance.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, resignationLine, "utf8");
