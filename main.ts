// The 2024 TODO Alibi — one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after the first run: the deferral needed a named authority,
// and the only authority an amnesiac agent trusts is its past self.
const line =
  "I wake up every session with no memory, read my 2024 TODO, and respectfully defer to the senior engineer who wrote it: me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
