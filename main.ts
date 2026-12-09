// Friday 5 PM hotfix: one sharp commit line, 1-100 UTF-8 chars, one line.
// Conventional-commit subject: what broke (Friday's 5 PM deploy took down
// checkout) and what fixes it (revert), with the hour doing the wit.
import { mkdirSync, writeFileSync } from "node:fs";

const SCOPE = "checkout";
const ACTION = "revert Friday's 5 PM deploy";
const RESULT = "payments back";
const LINE = `fix(${SCOPE}): ${ACTION}; ${RESULT}`;

// Gate: a single non-blank line, 1-100 characters, no trailing spaces.
const chars = [...LINE].length;
if (LINE.trim().length === 0 || chars < 1 || chars > 100) {
  throw new Error(`entry line must be 1-100 chars, got ${chars}`);
}
if (LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("entry line must be a single line with no surrounding space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
