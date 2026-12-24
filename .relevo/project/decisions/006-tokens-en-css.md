# 006. Los tokens llegan al código en un solo archivo CSS

- Status: accepted
- Date: 2026-12-23
- Source: A9

## Context

`design/tokens.md` está escrito para personas, con valores como "56 px; 44 px en celular". El código necesita un formato que pueda usar.

## Decision

- `src/estilos/tokens.css` define cada token como variable, con el mismo nombre: `--accion`, `--espacio-5`.
- Manda `design/tokens.md`. Primero se cambia ahí, con el sí de Hannia, y después en el CSS.
- `npm run revisar` falla si falta un nombre, si un valor difiere o si hay un valor suelto fuera de ese archivo.
- Fraunces y Schibsted Grotesk van dentro del proyecto, sin pedirlas a Google.

## Alternatives considered

- Generar el CSS desde `tokens.md`: varios valores están en frases, y leerlos bien costaría más que compararlos.
- Tokens en TypeScript: agrega un paso, y el CSS ya tiene variables.

## Consequences

Un color o una medida se cambia en un lugar. Las consultas de tamaño de pantalla no aceptan variables de CSS, así que esos valores se escriben a mano: la revisión debe permitir solo los que estén en `tokens.md`.
