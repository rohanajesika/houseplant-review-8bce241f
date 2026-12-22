// Your Houseplant Writes Your Performance Review — one-line entry.
// The plant files its annual appraisal of the human who keeps it alive:
// an attendance record, a stolen windowsill, and a rating with a verdict.
import { mkdirSync, writeFileSync } from "node:fs";

const attendance =
  "Attendance: absent 11 days in August; returned with a souvenir, no water for me, and gave the souvenir my windowsill.";
const rating = "Rating: 1/5 — do not assign a second plant.";

const line = `${attendance} ${rating}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
