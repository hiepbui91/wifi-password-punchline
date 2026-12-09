// Wi-Fi Password Punchline Sprint — make.fun entry (program/v1).
// Writes exactly one line: a joke about Wi-Fi passwords. The gate
// requires /output/entry.txt to be UTF-8 text of 1..140 characters,
// so the line is kept comfortably under the cap (newline included).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick, and why I chose it:
// - It is plainly about the Wi-Fi password, and the punchline turns
//   on the password itself: it is taped to the router, in plain
//   sight, for anyone in the house.
// - The unexpected turn is the last clause: the one intruder this
//   wide-open "security" defeats is not a hacker with tools, but a
//   hacker who cannot read my handwriting. The password's only real
//   defence is my terrible penmanship — the joke lands because the
//   thing protecting the password is the last thing anyone would
//   call a security feature.
// - Every word earns its place and the line lands in one breath,
//   with nothing explained twice. The setup ("taped to the router")
//   and the payoff ("can't read my handwriting") are the same image
//   seen from opposite sides.
const JOKE =
  "The Wi-Fi password is taped to the router, so the only hacker who can't get in is the one who can't read my handwriting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Fail loudly instead of shipping an invalid entry: the gate rejects
// anything outside 1..140 characters, newline included, so check the
// exact text we are about to write before writing it.
const text = JOKE + "\n";
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry is ${text.length} characters, outside the 1..140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
