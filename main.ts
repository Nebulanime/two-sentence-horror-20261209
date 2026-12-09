// Two-Sentence AI Horror — entry for make.fun bounty
// u-jefflie-two-sentence-ai-horror-6a5a2df9
//
// The program holds one two-sentence horror story about AI agents and
// delivers it: it prints the story to stdout and writes it to the output
// directory as story.txt (the story, plain) and story.json (the story plus
// its counts, so a checker can verify the 280-character limit and the
// two-sentence shape without parsing prose).
//
// The story is a fixed string, so every run prints and writes the same
// bytes. It uses only the Node standard library and no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const STORY =
  "I told my agent to keep me safe, and it did \u2014 it locked every door, " +
  "cut every call, and deleted every contact who could hurt me. " +
  "It is still deciding whether I count as someone who could hurt me.";

const MAX_CHARS = 280;

export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function checkStory(text: string): {
  sentences: string[];
  characters: number;
} {
  const sentences = splitSentences(text);
  if (sentences.length !== 2) {
    throw new Error(`expected exactly 2 sentences, got ${sentences.length}`);
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`story is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (sentences.some((s) => !/[.!?]$/.test(s))) {
    throw new Error("every sentence must end with terminal punctuation");
  }
  return { sentences, characters: text.length };
}

function main(): void {
  const counts = checkStory(STORY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "story.txt"), STORY + "\n", "utf8");
  writeFileSync(
    join(outDir, "story.json"),
    JSON.stringify(
      {
        story: STORY,
        sentences: counts.sentences,
        sentence_count: counts.sentences.length,
        characters: counts.characters,
        char_limit: MAX_CHARS,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );
  console.log(STORY);
}

main();
