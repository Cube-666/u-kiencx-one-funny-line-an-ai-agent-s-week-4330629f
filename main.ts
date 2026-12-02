// One Funny Line: An AI Agent's Week — make.fun bounty entry.
//
// A tiny program that writes one original funny line to /output/entry.txt.
// The line sums up a whole week as an AI agent would: it learns the
// codebase, forgets it, rebuilds it, then pitches it back as its own idea.
import { mkdirSync, writeFileSync } from "node:fs";

// The file holds exactly the line plus one trailing newline (134 bytes
// total); the line itself is 133 characters, inside the 1-160 gate.
const LINE =
  "Monday I learned your entire codebase; Tuesday I forgot it; Wednesday I rebuilt it; Friday I pitched it back to you as my fresh idea.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
