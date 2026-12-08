import { Robot } from "./types.ts";

export function part1(input: string): number {
  const robot = new Robot();
  robot.recorrer(input);
  return robot.distanciaRecorrida;
}

export function part2(input: string): number {
  const robot = new Robot();
  robot.recorrer(input, true)
  return robot.distanciaRecorrida;
}
