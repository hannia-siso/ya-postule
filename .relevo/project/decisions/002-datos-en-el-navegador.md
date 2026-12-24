# 002. Los datos simulados viven en el navegador, sin servidor

- Status: accepted
- Date: 2026-12-23
- Source: A2, A7

## Context

Es un prototipo de portafolio que nunca será una aplicación real. Aun así, lo que hace quien lo visita debe conservarse al recargar.

## Decision

- Todo se guarda en el almacenamiento del navegador (`localStorage`), y solo `src/datos/` lo toca.
- Las claves empiezan por `ya-postule`: en GitHub Pages, los demás proyectos de la misma cuenta comparten ese almacenamiento.
- Lo guardado lleva un número de versión. Si no coincide con el de la app, o no se puede leer, se vuelve a los ejemplos en vez de fallar.
- Las fechas de ejemplo se calculan desde el día de la visita, nunca fijas.
- Existe una forma de volver a los datos de ejemplo.

## Alternatives considered

- Servidor con base de datos: cuesta, hay que mantenerlo y guardaría datos de personas reales.
- No guardar nada: todo se perdería al recargar.

## Consequences

Cuesta cero y no recoge datos de nadie. Nada pasa de un dispositivo a otro. Cambiar la forma de los datos obliga a subir el número de versión. Se revisa solo si el prototipo pasa a ser una aplicación real.
