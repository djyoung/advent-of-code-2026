import * as fs from "fs";

const input = fs.readFileSync("src/day-1.txt").toString();
const lines = input.split("\n");
const count: Record<string, number> = {};

for (const line of lines) {
  count[line] = (count[line] ?? 0) + 1;
}

const arr = Object.entries(count);
arr.sort((a, b) => b[1] - a[1]);

const result = arr
  .slice(0, 3)
  .map((x) => parseInt(x[0]))
  .reduce((product, value) => product * value, 1);

console.log(result);
