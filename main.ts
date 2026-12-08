// One Packet, One Genius Upgrade — one vivid sentence, 180
// characters at most, naming the single best real-world upgrade that
// turns a packet of instant noodles into a restaurant-grade bowl.
//
// The winning line has to work twice over: a chef should recognise a
// trick that genuinely lifts the bowl, and a food writer should feel
// the bowl arrive through aroma, texture, heat and taste. The egg drop
// is that trick, and a spoon of chili crisp gives it the missing
// senses: crack an egg into the broth off the heat, stir in chili
// crisp, and the bowl has silk, heat, and a flavour that makes the
// packet taste like a decision.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Crack an egg into the broth off the heat and stir in a spoon of chili crisp — silk, heat, and the packet tastes like a decision.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 180 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`noodle line is ${LINE.length} characters, outside the 1-180 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
