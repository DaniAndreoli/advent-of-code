import type { IdCount } from "./types.ts";
import { masFrecuentesPrimero, menosFrecuentesPrimero, type CriterioDeOrden } from "./strategy.ts";

// ref: https://adventofcode.com/2026/day/1

/** El contexto: hace siempre lo mismo y delega el orden en la estrategia que recibe. */
function productoDeLosTresPrimeros(input: string, criterio: CriterioDeOrden): number {
  const [primero, segundo, tercero] = contarOcurrencias(input).toSorted(criterio);
  return primero!.id * segundo!.id * tercero!.id;
}

function contarOcurrencias(input: string): IdCount[] {
  const elements = input.trim().split(`\n`);
  const grouppedElementsMap = new Map<string, number>();

  // iteramos sobre cada elemento y agrupamos por ocurrencia
  for (const element of elements) {
    const grouppedElement = grouppedElementsMap.get(element);
    if (grouppedElement) {
      grouppedElementsMap.set(element, grouppedElement + 1)
    } else {
      grouppedElementsMap.set(element, 1);
    }
  }

  const result: IdCount[] = Array.from(grouppedElementsMap, ([id, count]) => ({ id: +id, count }));

  return result;
}

export function part1(input: string): number {
  return productoDeLosTresPrimeros(input, masFrecuentesPrimero)
}

export function part2(input: string): number {
  return productoDeLosTresPrimeros(input, menosFrecuentesPrimero)
}
