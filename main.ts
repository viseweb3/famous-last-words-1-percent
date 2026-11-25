// Famous Last Words at 1 Percent — the funniest last words a phone says
// when its battery hits 1 percent. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One percent. One last confession: I faked all of this so you'd finally put me down and go outside. It worked. You're welcome.";

// The bounty caps the line at 199 characters; refuse to emit an over-long one.
if (line.length > 199) {
  throw new Error(`line is ${line.length} characters, over the 199 limit`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
