import { mkdirSync, writeFileSync } from "node:fs";

const line = "My calendar said Monday, but my soul was still on Sunday buffering.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
