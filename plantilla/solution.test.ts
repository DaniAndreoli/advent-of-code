import assert from "node:assert/strict";
import { test } from "node:test";
import { part1, part2 } from "./solution.ts";

// Armar acá un caso propio, chico y verificable a mano, y sacar el skip.
// No pegar el ejemplo del enunciado: el autor pide no publicar el texto de los puzzles.
const caso = ``;

test("parte 1: caso propio", { skip: "falta el caso" }, () => {
  assert.equal(part1(caso), 0);
});

test("parte 2: caso propio", { skip: "falta el caso" }, () => {
  assert.equal(part2(caso), 0);
});
