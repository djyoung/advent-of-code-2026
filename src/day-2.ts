import { readFileSync } from "fs";

const WAYPOINTS = "roygbv";

function getTotalDistance(input: string) {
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

  return total;
}

const SORT = {
  r: 0,
  v: 1,
  b: 2,
  g: 3,
  y: 4,
  o: 5,
};

type SortKey = keyof typeof SORT;

function sortByDistance(input: string) {
  return input
    .split("")
    .sort((a, b) => SORT[a as SortKey] - SORT[b as SortKey])
    .join("");
}

function solve(input: string) {
  return {
    part1: getTotalDistance(input),
    part2: getTotalDistance(sortByDistance(input)),
  };
}

console.log(solve(readFileSync("src/day-2.txt", "utf-8")));
