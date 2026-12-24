# Architecture

- Status: draft
- Updated: 2026-12-23

## Open

Última respondida: A12 (23 de diciembre de 2026). Hannia aceptó A1 a A4 como se propusieron y cambió tres: en A5, el historial se conecta a su cuenta de GitHub; en A6, el repositorio es público; en A12, todo va en ese único repositorio público, también las notas de `.relevo/`, después de quitar lo que no es para mostrar. Se le muestra qué se quita antes de subir nada. De A7 a A11 no pidió cambios: se toman como aceptadas y se confirman en el resumen final.

La limpieza se hizo el 23 de diciembre, con el sí de Hannia. Lo quitado está en un documento aparte que no se sube.

Abierta: A13 (si se publica en GitHub Pages en vez de Cloudflare Pages, lo que cambiaría A4). Los registros de `decisions/` se escriben al cerrar las rondas.

## Stack

- React con TypeScript y Vite. CSS normal, sin librería de estilos ni de componentes (A1).
- TypeScript 6, no 7: `typescript-eslint` 8.77 pide una versión menor que 6.1 (A1, comprobado el 22 de diciembre de 2026).
- React Router: cada pantalla tiene su propia dirección (A8).
- Sin servidor. Los datos simulados se guardan en el navegador de cada visitante y se pueden devolver a los de ejemplo (A2).
- Cuenta simulada (A3):
  - La contraseña nunca se guarda ni se envía; solo se revisa que tenga 8 caracteres.
  - Google y LinkedIn entran directo, sin imitar sus páginas.
  - "Iniciar sesión" abre el tablero con datos de ejemplo. "Crear cuenta" sigue D41 y puede empezar vacío.
  - Las pantallas de cuenta llevan la línea "Esto es un prototipo. No uses una contraseña real". Es un agregado al diseño, aprobado por Hannia en A3.
- Se publica en Cloudflare Pages, subiendo la carpeta ya construida (A4, en revisión en A13).
- Control de versiones con git, en un repositorio público de la cuenta de GitHub de Hannia: https://github.com/hannia-siso/ya-postule. Incluye `.relevo/` (A12). Un punto guardado al terminar cada paso, firmado con el correo anónimo de GitHub (A5, A6).
- Fraunces y Schibsted Grotesk van dentro del proyecto, sin pedirlas a Google (A9).
- Playwright con Chrome para las pruebas aprobadas, Vitest para las libres y axe para accesibilidad (A10, A11).

## Map

Cuatro partes dentro de `src/` (A8):

| Parte | Qué hace | Qué puede usar |
|---|---|---|
| `pantallas/` | Cada sección: Tablero, Ofertas, Inicio y las demás | `componentes`, `reglas`, `datos` |
| `componentes/` | Piezas que solo muestran lo que reciben. No conocen lo guardado | Ninguna de las otras |
| `reglas/` | Lo que se decide sin pantalla, como cuándo una oferta es "Verificada" | Ninguna de las otras |
| `datos/` | Los ejemplos y lo guardado. Única parte que toca el almacenamiento del navegador | `reglas` |

## Data

Decidido en A7.

- **Postulación**, el centro: cargo, empresa, plataforma, fecha, estado, motivo si está cerrada, nota y próxima fecha. Apunta a una hoja de vida y, si vino de Ofertas, a esa oferta.
- **Hoja de vida**: va aparte. Renombrarla cambia el nombre en todas las postulaciones; si se elimina, las postulaciones conservan el nombre (D45).
- **Oferta**: guarda sus cuatro criterios. "Verificada" se calcula de ellos, nunca se guarda.
- **Perfil**, **plataformas conectadas** y **mensajes de la comunidad**: aparte. Los mensajes llevan solo el seudónimo (D34).
- **Avisos** y "Lo próximo": salen de las fechas de las postulaciones y de los cambios de estado. No se escriben por separado.
- Las fechas de ejemplo se calculan desde el día de la visita, para que no envejezcan.
- Lo guardado lleva un número de versión. Si no coincide con el de la app, se vuelve a los ejemplos en vez de fallar.

## Where things live

| What | Where |
|---|---|
| Code | `src/` |
| Locked acceptance tests | `pruebas/aprobadas/`, una carpeta por spec |
| Free tests | Junto al código que prueban, en `src/` |
| Design tokens, as the code consumes them | `src/estilos/tokens.css`, con los mismos nombres de `design/tokens.md`, que es el que manda (A9) |

## Commands

Existen desde la spec 000 (A11).

| To | Run |
|---|---|
| Run the project | `npm run dev` |
| Run the tests | `npm test` |
| Run the automatic checks | `npm run revisar` |

## Automatic checks

| What is checked | How |
|---|---|
| Values outside the tokens | `npm run revisar`: valores sueltos en el CSS, y nombres o valores de `tokens.css` que difieran de `tokens.md` |
| Accessibility, in the active mode | axe dentro de las pruebas, en cada pantalla. Además, recorrido con teclado en cada spec, porque axe detecta solo una parte |
| Layer boundaries | `npm run revisar`: usos entre partes que no estén en la tabla de Map |
| Locked tests unchanged | `npm run revisar` compara la huella de cada prueba aprobada, sus datos y su configuración con una lista. Corre también antes de guardar cada punto en git. La lista solo se actualiza con el sí de Hannia (A10) |

El candado avisa, no impide: se puede saltar a propósito. El historial deja el rastro.

## Decisions

| Record | Decision |
|---|---|
| | |

## Open questions

- Dónde va la opción de volver a los datos de ejemplo (A2). Se decide en la spec que la toque.
