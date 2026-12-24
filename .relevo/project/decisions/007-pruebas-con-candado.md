# 007. Las pruebas aprobadas van aparte y con candado

- Status: accepted
- Date: 2026-12-23
- Source: A10, A11

## Context

Quien construye no debe poder cambiar una prueba aprobada para que pase. El proyecto está en nivel standard.

## Decision

- Las aprobadas van en `pruebas/aprobadas/`, una carpeta por spec, con Playwright sobre Chrome. Incluyen axe en cada pantalla.
- Las libres van junto al código, con Vitest.
- Una lista guarda la huella de cada prueba aprobada, sus datos y su configuración. `npm run revisar` la compara y dice qué archivo cambió. Corre también antes de guardar cada punto en git.
- La lista solo se actualiza con el sí de Hannia, y el cambio se anota en "Clarifications" de la spec.
- La huella no depende del tipo de salto de línea, porque git puede cambiarlo en Windows.
- Comandos: `npm run dev`, `npm test` y `npm run revisar`.

## Alternatives considered

- Confiar solo en el historial de git: el cambio se vería, pero nadie avisaría.
- Un bloqueo que lo impida del todo: más trabajo del que pide el nivel standard. Se puede sumar en GitHub sin rehacer nada.

## Consequences

Un cambio no pasa sin que se note, pero el candado avisa, no impide: se puede saltar a propósito. Axe detecta solo una parte de los problemas, así que cada spec se recorre también con teclado.
