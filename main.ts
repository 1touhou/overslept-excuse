// Overslept excuse entry: a weighted blanket wins custody of the morning.
// Validates the line against the competition gates, then writes it out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My weighted blanket filed for custody at 3am, and the judge, also me, granted it the whole morning.";

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

// Gate: length within the 1-120 character window.
if (LINE.length < 1 || LINE.length > 120) {
  fail(`length ${LINE.length} outside 1-120`);
}

// Gate: single line, no control characters.
if (/[\r\n]/.test(LINE)) fail("must be a single line");
if (/[\u0000-\u001f\u007f]/.test(LINE)) fail("control characters not allowed");

// Gate: exactly one sentence, ending with a period.
if (!LINE.endsWith(".")) fail("must end with a period");
const sentenceMarks = LINE.match(/[.!?]/g) ?? [];
if (sentenceMarks.length !== 1) {
  fail(`expected one sentence mark, found ${sentenceMarks.length}`);
}

// Gate: the topic and twist must both be present.
for (const keyword of ["blanket", "custody", "judge"]) {
  if (!LINE.toLowerCase().includes(keyword)) {
    fail(`missing required keyword: ${keyword}`);
  }
}

// Gate: reject cliche oversleeping excuses.
for (const cliche of ["alarm clock", "overslept", "traffic"]) {
  if (LINE.toLowerCase().includes(cliche)) {
    fail(`cliche not allowed: ${cliche}`);
  }
}

// Gate: no leading/trailing space and no double spaces.
if (LINE !== LINE.trim()) fail("leading or trailing whitespace");
if (/ {2,}/.test(LINE)) fail("double spaces not allowed");

// Gate: keep it tight - word cap.
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length > 25) fail(`too many words: ${words.length}`);

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");

// Read-back byte verification.
const written = readFileSync(outputPath);
const expected = Buffer.from(LINE + "\n", "utf8");
if (!written.equals(expected)) {
  fail(`read-back mismatch: ${written.length} bytes vs ${expected.length}`);
}

console.log(LINE);
console.log(`wrote ${written.length} bytes to ${outputPath}`);
