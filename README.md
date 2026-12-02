# Advent of Code

Sitio: https://adventofcode.com. Ediciones anteriores disponibles en `https://adventofcode.com/<año>` (desde 2015), siempre abiertas.

## Estructura

- `<año>/`: una carpeta por edición (2026 es la actual). Las de años anteriores se crean al empezar a ejercitar con esa edición.
- Dentro de cada año, una carpeta por día: `day01/`, `day02/`, ...

## Uso

Requiere Node 22.6 o superior. Correr desde esta carpeta, después de `npm install`.

- `npm run nuevo -- 2026 2`: crea `2026/day02/` desde `plantilla/`.
- `npm test`: corre los casos de prueba propios de cada día (`solution.test.ts`).
- `npm run dia -- 2026 2`: corre `part1` y `part2` contra `input.txt`.
- `npm run typecheck`: chequeo de tipos.

Rutina por día: pegar el input en `input.txt`, armar un caso propio en el test (no el ejemplo del enunciado), resolver, completar `notas.md`.

## Cómo funciona

- Un puzzle por día desde el 1 de diciembre, se desbloquea a las 02:00 de Argentina (medianoche EST).
- Dos partes por día, una estrella cada una. La Parte 2 aparece al resolver la Parte 1.
- El input es personal (requiere login). Se envía solo la respuesta, no el código.

## Reglas del autor

- No usar IA para resolver los puzzles.
- No publicar el texto de los puzzles ni los inputs: si esto va a un repo público, los inputs van al `.gitignore`.
