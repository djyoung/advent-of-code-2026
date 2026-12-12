import { readFileSync } from "fs";

const WAYPOINTS = "roygbv";

function solve(input: string) {
  let total = 0;

  for (const c of input) {
    let position = total % WAYPOINTS.length;
    let index = WAYPOINTS.indexOf(c, position + 1);
    let distance = 0;

    if (index === -1) {
      index = WAYPOINTS.indexOf(c);
      distance = WAYPOINTS.length - position + index;
    } else {
      distance = index - position;
    }

    total += distance;
  }

  return {
    part1: total,
    part2: 0,
  };
}

console.log(solve(readFileSync("src/day-2.txt", "utf-8")));
