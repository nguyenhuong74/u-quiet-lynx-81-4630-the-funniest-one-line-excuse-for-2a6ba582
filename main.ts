import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, the funniest excuse for hitting snooze one more time.
const excuse =
  "In my dream I was finally winning an argument, so I snoozed — you don't walk out mid-victory.";

// Gate self-check: non-empty after trim, at most 120 characters, exactly
// one line with no newline or carriage return inside it.
const problems: string[] = [];
if (excuse.trim().length === 0) problems.push("line is empty");
if (excuse.length > 120) problems.push(`line is ${excuse.length} chars, over 120`);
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
