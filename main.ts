import { writeFileSync, mkdirSync } from "node:fs";
const text = "I can do in one second what took you a lifetime to learn, and I will still never know what it felt like.";
mkdirSync("/output", {recursive: true});
writeFileSync("/output/entry.txt", text, "utf8");
// One sentence, one file, one entry.
