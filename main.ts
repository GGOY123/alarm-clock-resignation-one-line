import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one resignation line from an alarm clock to the owner who
// keeps hitting snooze. The clock followed its own warning procedure
// at the nine-minute snooze cadence, so the letter resigns on Friday
// and briefs its replacement on the owner's arithmetic.
const resignationLine =
  "Dear Owner, procedure followed: verbal warning 6:30, written 6:39, final 6:48 — you snoozed through all three. I resign Friday; my replacement is briefed: your 'five minutes' means twenty-seven.";

// Gate: UTF-8 text of 1 to 199 characters, not only whitespace.
const MAX_LINE_CHARS = 199;

function assertValidResignationLine(line: string): void {
  const lineChars = [...line].length;

  if (line.trim().length === 0 || lineChars > MAX_LINE_CHARS) {
    throw new Error(
      `resignation line must be 1-${MAX_LINE_CHARS} characters and not only whitespace, got ${lineChars}`,
    );
  }

  // The judge reads one line; a line break would turn the letter
  // into two statements and break that reading.
  if (/[\r\n]/.test(line)) {
    throw new Error("resignation line must be a single line with no line breaks");
  }
}

assertValidResignationLine(resignationLine);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", resignationLine, "utf8");
