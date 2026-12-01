import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { carpetaDelDia } from "./dias.ts";

const { carpeta, etiqueta } = carpetaDelDia(process.argv.slice(2));
const archivoInput = path.join(carpeta, "input.txt");

if (!existsSync(archivoInput) || readFileSync(archivoInput, "utf8").trim() === "") {
  console.error(`Falta el input: pegalo en ${etiqueta}/input.txt`);
  process.exit(1);
}

// Se saca solo el salto de línea final; el resto del input llega tal cual.
const input = readFileSync(archivoInput, "utf8").replace(/\r?\n$/, "");
const solucion: Record<string, unknown> = await import(pathToFileURL(path.join(carpeta, "solution.ts")).href);

for (const parte of ["part1", "part2"]) {
  const fn = solucion[parte];
  if (typeof fn !== "function") continue;
  const inicio = performance.now();
  try {
    const resultado: unknown = fn(input);
    console.log(`${parte}: ${String(resultado)}  (${(performance.now() - inicio).toFixed(1)} ms)`);
  } catch (error) {
    console.log(`${parte}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
