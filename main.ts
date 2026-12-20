// SPDX-License-Identifier: MIT
// One-line out-of-office auto-reply, written to /output/entry.txt.
//
// The joke is a triage rule every office worker secretly recognises:
// "urgent" has been inflated into meaninglessness, so the only honest
// signal left is who is still panicking after the break. The line sets
// up like a normal away message, turns on the resend instruction, and
// lands its last word on the mechanism itself.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I am out of the office until January 5. If your message is truly " +
  "urgent, please send it again on January 6, because I triage my " +
  "inbox by who panics twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
