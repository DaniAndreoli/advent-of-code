import assert from "node:assert/strict";
import { test } from "node:test";
import { part1, part2 } from "./solution.ts";

// Armar acá un caso propio, chico y verificable a mano, y sacar el skip.
// No pegar el ejemplo del enunciado: el autor pide no publicar el texto de los puzzles.
export type Caso = { program: string, expected: number }

new Array<Caso>()

const casosDia1 = new Array<Caso>(
  { program: `gybor`, expected: 18 },
  { program: `oooo`, expected: 19 },
  { program: `bvrgyo`, expected: 19 },
);

const casosDia2 = new Array<Caso>(
  { program: 'vrvbvg', expected: 33 },
  { program: 'groovyyoyo', expected: 55 },
  { program: 'bygbrovgy', expected: 49 },
)

test("parte 1: caso propio", () => {
  for (const caso of casosDia1) {
    assert.equal(part1(caso.program), caso.expected);
  }
});

test("parte 2: caso propio", () => {
  for (const caso of casosDia2) {
    assert.equal(part2(caso.program), caso.expected);
  }
});
