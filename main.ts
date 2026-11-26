import * as fs from "node:fs";

const LINE =
  "I bought my cat a $90 bed; she sleeps in the box it came in and charges me rent in hair.";

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry is empty");
}
if (LINE.length >= 200) {
  throw new Error("entry is " + LINE.length + " chars, must be under 200");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE);
