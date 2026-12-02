import type { IdCount } from "./types.ts";

export type CriterioDeOrden = (a: IdCount, b: IdCount) => number;
export const masFrecuentesPrimero: CriterioDeOrden = (a, b) => b.count - a.count;
export const menosFrecuentesPrimero: CriterioDeOrden = (a, b) => a.count - b.count;
