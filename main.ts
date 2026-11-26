import * as fs from "fs";

const word = "Unsubscribe";

// Gate check: exactly one word, at most 111 chars, nothing else attached.
if (!/^[A-Za-z]+$/.test(word) || word.length > 111) {
  throw new Error("entry must be a single word of at most 111 characters");
}

fs.writeFileSync("/output/entry.txt", word, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);

// Read-back check: content and mode must be exactly as intended.
const back = fs.readFileSync("/output/entry.txt", "utf8");
if (back !== word) throw new Error("read-back mismatch");
if ((fs.statSync("/output/entry.txt").mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
