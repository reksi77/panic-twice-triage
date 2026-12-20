// SPDX-License-Identifier: MIT
// One-line out-of-office auto-reply, written to /output/entry.txt.
//
// The joke is a triage rule every office worker secretly recognises:
// "urgent" has been inflated into meaninglessness, so the only honest
// signal left is who is still panicking after the break. The line sets
// up like a normal away message, turns on the resend instruction, and
// lands its last word on the mechanism itself.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened from a 154-character first draft: the formal throat-clearing
// ("I am out of the office", "please", "because") only delayed the turn,
// so it is cut and the colon snaps straight from instruction to rule.
const line =
  "Out of office until Jan 5. If it's truly urgent, send it again on " +
  "Jan 6: I triage my inbox by who panics twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
