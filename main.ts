import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, the funniest excuse for hitting snooze one more time.
const excuse =
  "In my dream I was finally winning an argument, so I snoozed — you don't walk out mid-victory.";

// Gate self-check: 1-120 characters, exactly one line, and no padding.
// Count code points via [...excuse] rather than .length so a multibyte
// character (like the em dash here, or an emoji) counts as the single
// character a reader sees, not as its UTF-16 code units. Reject leading
// or trailing whitespace too: the gate reads the line as written, so
// padding would waste characters and could look like a blank first line.
const charCount = [...excuse].length;
const problems: string[] = [];
if (charCount < 1) problems.push("line is empty");
if (charCount > 120) problems.push(`line is ${charCount} chars, over 120`);
if (excuse !== excuse.trim()) {
  problems.push("line has leading or trailing whitespace");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  problems.push("line contains a line break");
}
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const payload = excuse + "\n";
const destinations = ["/output/entry.txt", "./entry.txt"];

let delivered = false;
for (const destination of destinations) {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, payload, "utf8");
    delivered = true;
    break;
  } catch {
    // That path is not writable here; fall through to the next one.
  }
}

if (delivered) {
  console.log(excuse);
} else {
  process.stdout.write(payload);
}
