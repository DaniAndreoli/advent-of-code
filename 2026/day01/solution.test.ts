import assert from "node:assert/strict";
import { test } from "node:test";
import { part1, part2 } from "./solution.ts";

// Lista propia, no es la del enunciado (el autor pide no publicar el texto de los puzzles).
// Ocurrencias: 11 x7, 23 x6, 35 x5, 47 x4, 59 x3, 62 x2, 84 x1. Sin empates.
const ids = `
11
23
23
35
11
23
47
11
47
11
59
84
35
23
59
23
47
23
47
35
11
62
11
35
35
11
62
59
`;

test("parte 1: producto de los tres IDs más frecuentes", () => {
  assert.equal(part1(ids), 11 * 23 * 35);
});

test("parte 2: producto de los tres IDs menos frecuentes", () => {
  assert.equal(part2(ids), 84 * 62 * 59);
});
