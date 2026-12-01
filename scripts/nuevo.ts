import { cpSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { carpetaDelDia } from "./dias.ts";

const { raiz, carpeta, etiqueta } = carpetaDelDia(process.argv.slice(2));

if (existsSync(carpeta)) {
  console.error(`${etiqueta} ya existe, no lo piso.`);
  process.exit(1);
}

cpSync(path.join(raiz, "plantilla"), carpeta, { recursive: true });
writeFileSync(path.join(carpeta, "input.txt"), "");
console.log(`Creado ${etiqueta}. Pegá tu input en ${etiqueta}/input.txt`);
