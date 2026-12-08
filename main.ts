// Your Houseplant's One-Line Review of You — entrypoint.
// Writes the one-line performance review a houseplant would give
// its caretaker (at most 199 characters) to /output/entry.txt.
// Competition: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// (make.fun, account @bangjacky). The review is assembled from the
// beats below, so the plant's evidence and its verdict stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The review, beat by beat: the star rating first, so the line
// reads as a review before it reads as a sentence — then the name
// the caretaker chose, the tender detail — then the watering
// record that reinterprets it, landing on the verdict in the
// last word.
const PARTS = [
  "★☆☆☆☆.",
  "He named me Hope —",
  "which, given the watering schedule,",
  "feels less like affection and more like a diagnosis.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 199;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
