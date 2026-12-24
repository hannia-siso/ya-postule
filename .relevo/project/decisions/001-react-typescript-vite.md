# 001. React con TypeScript y Vite, sin librería de estilos ni de componentes

- Status: accepted
- Date: 2026-12-23
- Source: A1, A8

## Context

El prototipo tiene varias pantallas que comparten piezas y datos que cambian en varios lugares a la vez. El código se construye con Claude (Q1).

## Decision

- React con TypeScript y Vite. React Router para que cada pantalla tenga su dirección.
- CSS normal con los tokens del proyecto. No se agrega librería de estilos ni de componentes.
- TypeScript 6, no 7, mientras `typescript-eslint` no admita el 7 (la 8.77 pide una versión menor que 6.1; comprobado el 22 de diciembre de 2026).
- Una dependencia nueva que afecte más de una spec se consulta antes de agregarla.

## Alternatives considered

- HTML, CSS y JavaScript sin nada más: no instala nada, pero con siete specs se vuelve difícil de mantener, como el archivo único del prototipo de Design.
- Next.js: pensado para sitios con servidor, que aquí no hay.

## Consequences

Cada pieza se construye una vez y los errores de tipos salen antes de abrir la página. Los cambios de código dependen de Claude. Se revisa la versión de TypeScript cuando `typescript-eslint` admita la 7.
