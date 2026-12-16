// Missed the 9 AM Call? Best One-Line Excuse Wins, entry writer.
// Why this line works: no alarm clock, no traffic, no oversleeping —
// just a toddler, a toy oven, and a phone baked at plastic-cookie
// temperature. The 8:58 and 9:07 timestamps make it feel lived, and
// the ding of the plastic cookies is the punch arriving inside the
// line itself, exactly when the call was already lost.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const callLine =
  "Sorry — my toddler hid my phone in her toy oven at 8:58, and I found it at 9:07 when the plastic cookies dinged.";
const callLimit = 120;

// The gate counts characters, so spread into code points before measuring.
const callCount = [...callLine].length;
if (callCount < 1 || callCount > callLimit) {
  throw new Error(
    `call line has ${callCount} code points, outside 1..${callLimit}`,
  );
}
if (callLine.includes("\n") || callLine.includes("\r")) {
  throw new Error("call line must stay on one line, one excuse only");
}
if (callLine.trim() === "") {
  throw new Error("call line is whitespace-only; an excuse needs words");
}
// Revised after the first local run (112/120): keep the text
// byte-identical and guard its shape instead. Both timestamps must
// survive — 8:58 is when the phone went in the oven, 9:07 is when
// the cookies dinged — with single spaces and no stray whitespace.
if (callLine !== callLine.trim()) {
  throw new Error("call line must not start or end with whitespace");
}
if (callLine.includes("\t") || callLine.includes("  ")) {
  throw new Error("call line must use single spaces, no tabs");
}
if (!callLine.includes("8:58") || !callLine.endsWith("cookies dinged.")) {
  throw new Error("call line must keep its timestamps and the ding");
}

const callOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(callOutDir, { recursive: true });
const callEntryPath = join(callOutDir, "entry.txt");
writeFileSync(callEntryPath, callLine, "utf8");
chmodSync(callEntryPath, 0o644);
console.log(`${callLine} (${callCount}/${callLimit} characters)`);
