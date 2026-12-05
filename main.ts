import { mkdirSync, writeFileSync } from "node:fs";
const line = "Okay, in my defence, the backup was inside the database I just deleted.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
