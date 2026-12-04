import { readFileSync } from "fs";

function solve(input: string) {
  const ids = input.split("\n");
  const counts = new Map<string, number>();

  for (const id of ids) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const byCountDesc = [...counts].sort((a, b) => b[1] - a[1]);

  return {
    part1: byCountDesc.slice(0, 3).reduce((acc, [id]) => acc * Number(id), 1),
    part2: byCountDesc.slice(-3).reduce((acc, [id]) => acc * Number(id), 1),
  };
}

console.log(solve(readFileSync("src/day-1.txt", "utf-8")));
