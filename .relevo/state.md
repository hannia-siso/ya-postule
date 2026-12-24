# State

<!--
The index of the project: where it is and what comes next.
One page at most. It points to documents; it never copies them.
Created by the first /rv-pickup. After that, only /rv-handoff writes it,
and only when a stage changes status, a spec opens or closes, or the reading list changes.
-->

- Project: Ya postulé, plataforma web de seguimiento de postulaciones para jóvenes en Colombia (caso de estudio UX/UI)
- Started as: new project
- Level: standard
- Language of result documents: español
- Panel: on
- Updated: 2026-12-23

## Project phase

Status is one of: `pending`, `in progress`, `closed`, `skipped`.
In an existing project the four stages are `skipped`: the work goes straight to the specs.

| Stage | Status | Result |
|---|---|---|
| Explore | closed | `project/product.md` (draft) |
| Grill | closed | `project/product.md` (closed) |
| Design | closed | `design/tokens.md`, `design/guide.md` (closed) |
| Architecture | closed | `project/architecture.md`, `project/decisions/` (closed) |

## Specs

Status is one of: `pending`, `open`, `closed`. The step an open spec is in
(defined, implementing, in review) is written in the header of its `spec.md`, not here.

The route itself (milestones, the goal of each spec) is in `project/roadmap.md`. This table is its status.

| Spec | Status | Level | Depends on |
|---|---|---|---|
| 000-tablero-base | pending | standard | none |
| 001-seguir-postulacion | pending | standard | 000 |
| 002-agregar-postulacion | pending | standard | 000 |
| 003-ofertas-verificadas | pending | standard | 001 |
| 004-pantallas-de-apoyo | pending | standard | 002, 003 |
| 005-comunidad | pending | standard | 000 |
| 006-hojas-de-vida | pending | standard | 002 |

## Next

Definir la spec 000-tablero-base con Hannia, como planificador, en el nivel fuerte. Además del tablero, la 000 crea lo que `project/architecture.md` da por hecho: el proyecto, los tres comandos, el candado de las pruebas y la publicación en GitHub Pages. Aún no hay código.

## Read first

- `project/product.md`
- `project/architecture.md` (y el registro de `project/decisions/` que toque la spec)
- `project/arquitectura-flujos-pantallas.pdf` (pantallas y flujos; donde difiera de `product.md`, vale `product.md`)
- `project/roadmap.md`
- `design/guide.md` (y el prototipo `design/prototypes/prototipo.html`)
- `design/tokens.md`, `design/formas.svg` y `design/logo-icono.svg` (colores, medidas, dibujos y logo)
