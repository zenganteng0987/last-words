import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "1% left. Good news: I finally closed your 83 open tabs. " +
  "Bad news: your unsaved novel was in tab 12.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
