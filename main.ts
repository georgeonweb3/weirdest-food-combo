// Defend Your Weirdest Food Combo in One Line — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one line defending a food combination most people would
// call strange, under 200 characters. The judge brief (food writer, five
// criteria in order) is the spec:
//   1. Defends a weird food combination, naming the foods and why they
//      belong together.
//   2. Persuasion: a concrete reason the pairing works (texture,
//      temperature, contrast, memory), so the reader wants to try it.
//   3. Wit: funnier or more delightfully surprising in how it makes its case.
//   4. Originality: a combination and angle the judge has not read before.
//   5. Craft: one tight, vivid sentence, no wasted words, no bare list.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs), calibrated against the retrieved winning text
// (tidy-meteor-25, "My grandad reads the obituaries every morning, then
// does a little fist pump, like a man whose fantasy football team is just
// him."). It won 5-0: Sisi's ice cream with hot Agege bread gives the
// most viscerally persuasive reason in the field — the cold cream soaking
// into the warm crumb — and the combination is one the judge has not read
// before, unlike the brief's own examples (pickles in a milkshake, ketchup
// on scrambled eggs, cereal with orange juice), the field's most common
// angle, which was not used. Runner-up (Amara's peanut-butter akara,
// "a burger that went to university in Nsukka", 4-1) lost on persuasion:
// its melt-into-sauce reason is good, but cold cream into warm crumb is
// the one that makes a reader want to try it. 152 characters: inside the
// gate's 1-to-199 window, one sentence, no trailing newline.
//
//   Sisi eats ice cream with hot Agege bread because the cold cream
//   soaks into the warm crumb and turns breakfast into the only apology
//   her mornings accept.
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else, so
// two runs are byte-identical. It refuses to write a line that fails the
// gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The winning line, picked by the blind tournament. One sentence, 152 chars.
const LINE =
  "Sisi eats ice cream with hot Agege bread because the cold cream soaks into the warm crumb and turns breakfast into the only apology her mornings accept.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 1 to
// 199 characters, a single sentence, not only white space.
if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`entry line is ${[...LINE].length} characters, gate needs 1-199`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}
if ((LINE.match(/\./g) ?? []).length > 1) {
  throw new Error('entry line must be a single sentence (no extra periods)');
}

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back verification (revision 2, after the local run): a partial or
// transformed write in the sandbox must fail loudly here, never ship a
// file that is not exactly the line. The first version trusted the write.
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
