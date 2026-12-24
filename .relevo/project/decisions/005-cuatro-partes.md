# 005. El código se divide en pantallas, componentes, reglas y datos

- Status: accepted
- Date: 2026-12-23
- Source: A8

## Context

Cada spec la construye un contexto nuevo. Sin una regla, cada uno organizaría el código a su manera.

## Decision

Dentro de `src/`:

- `pantallas/` puede usar `componentes/`, `reglas/` y `datos/`.
- `componentes/` solo muestra lo que recibe y no usa ninguna de las otras.
- `reglas/` decide sin pantalla y no usa ninguna de las otras.
- `datos/` tiene los ejemplos y lo guardado, y puede usar `reglas/`.

`npm run revisar` falla si algo se cruza.

## Alternatives considered

- Una carpeta por sección, con todo adentro: las piezas compartidas terminarían repetidas.
- Más capas: demasiada estructura para un prototipo sin servidor.

## Consequences

Las reglas se prueban sin abrir una pantalla. Un componente que necesite un dato lo recibe de su pantalla, aunque sea un paso más.
