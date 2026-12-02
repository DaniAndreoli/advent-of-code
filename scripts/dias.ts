import { existsSync, statSync } from "node:fs";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");

/**
 * Devuelve la carpeta del día a partir de `<año> <día>` o de la ruta a la carpeta
 * (esto último lo usa el debugger de VS Code).
 */
export function carpetaDelDia(args: string[]): { raiz: string; carpeta: string; etiqueta: string } {
  const [primero] = args;
  if (args.length === 1 && primero && existsSync(primero) && statSync(primero).isDirectory()) {
    const carpeta = path.resolve(primero);
    return { raiz, carpeta, etiqueta: path.relative(raiz, carpeta) };
  }

  const [anio, dia] = args.map(Number);
  if (!anio || !dia || anio < 2015 || dia < 1 || dia > 25) {
    console.error("Uso: npm run <nuevo|dia> -- <año> <día>   (ej: npm run dia -- 2026 1)");
    process.exit(1);
  }
  const nombre = `day${String(dia).padStart(2, "0")}`;
  return { raiz, carpeta: path.join(raiz, String(anio), nombre), etiqueta: `${anio}/${nombre}` };
}
