import {
  toGole,
  golePairs,
  goleCount
} from "@gole-number-system/gole-core";

console.log("Gole Number System Test");

console.log("Number 123:", toGole(123));

console.log("Number 456:", toGole(456));

console.log("Gole Pairs:", golePairs(123));

console.log("Symbol Count:", goleCount(123));