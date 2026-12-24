# 004. Lo que se puede calcular no se guarda

- Status: accepted
- Date: 2026-12-23
- Source: A7

## Context

Varios datos aparecen en más de un lugar: el nombre de una hoja de vida, la etiqueta "Verificada", los avisos. Guardarlos repetidos permite que se contradigan.

## Decision

- La postulación es el centro. Apunta a una hoja de vida y, si vino de Ofertas, a una oferta.
- Renombrar una hoja de vida cambia el nombre en todas sus postulaciones. Si se elimina, las postulaciones conservan el nombre (D45).
- "Verificada" se calcula de los cuatro criterios de la oferta.
- Los avisos y "Lo próximo" salen de las fechas de las postulaciones y de los cambios de estado.
- Los contadores (cuántas activas, en cuántas se usó una hoja de vida) se cuentan al mostrarlos.
- Los mensajes de la comunidad llevan solo el seudónimo, nunca un enlace al perfil (D34).

## Alternatives considered

- Guardar cada dato donde se muestra: más directo al principio, pero la etiqueta podría contradecir al panel de criterios.

## Consequences

Un cambio se ve en todas partes sin trabajo extra. Con pocas decenas de datos, calcular no cuesta nada.
