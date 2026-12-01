import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");

/** Valida `<año> <día>` de la línea de comandos y devuelve la carpeta del día. */
export function carpetaDelDia(args: string[]): { raiz: string; carpeta: string; etiqueta: string } {
  const [anio, dia] = args.map(Number);
  if (!anio || !dia || anio < 2015 || dia < 1 || dia > 25) {
    console.error("Uso: npm run <nuevo|dia> -- <año> <día>   (ej: npm run dia -- 2026 1)");
    process.exit(1);
  }
  const nombre = `day${String(dia).padStart(2, "0")}`;
  return { raiz, carpeta: path.join(raiz, String(anio), nombre), etiqueta: `${anio}/${nombre}` };
}
