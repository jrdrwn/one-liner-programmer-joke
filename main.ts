import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer joke for make.fun's The One-Liner Room bounty.
// Written fresh for this entry: the file-naming ritual every programmer
// recognises, and the deploy that ignores it anyway.
const JOKE =
  "I renamed it final-final-v2-REALLY-final.yaml and production still loaded the one from 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
