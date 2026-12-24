# Spec 000: tablero-base

- Status: implementing
- Kind: feature
- Level: standard
- Depends on: none
- Tests locked: 2026-12-23
- Updated: 2026-12-23

## Goal

Quien abre el sitio ve su menú y el tablero con 12 postulaciones simuladas en cinco columnas, una por estado. Sirve al flujo 3 de `product.md`. Es también el esqueleto del proyecto: deja listos los comandos, las revisiones, el candado de las pruebas y la publicación.

## What was found

- No hay código. El tablero aprobado está en `design/prototypes/prototipo.html` (`#postulaciones`) y tiene más de lo que pide el roadmap: buscador, filtros, "Lo próximo", "Avisos", "Un respiro", y cómo se ve cargando y sin conexión. Nada de eso estaba en una spec.
- GitHub Pages está apagado en el repositorio (comprobado el 23 de diciembre de 2026). El flujo de publicación no puede activarlo con su permiso normal: lo hace Hannia una vez, en los ajustes de GitHub.
- En el computador de Hannia hay Node 26.13, npm 11.20 y Chrome. No está `gh`.
- Versiones disponibles ese día: Vite 8.4.5, React 19.3.1, React Router 8.5.5, TypeScript 6.0.3 (la 7 no sirve, ver `architecture.md`), Playwright 1.66.1, Vitest 5.1.2 y `@axe-core/playwright` 4.14.1. Las dos fuentes están en `@fontsource-variable`.

## Scope

- In: el proyecto y sus tres comandos; las revisiones automáticas y el candado; la publicación en GitHub Pages; los tokens, las fuentes y los dibujos; el menú; el tablero con su título, las cinco columnas y las 12 postulaciones de ejemplo.
- Out: buscador, filtros, "Lo próximo", "Avisos", "Un respiro", cargando, sin conexión y panel lateral (007); abrir una postulación (001); tablero vacío y "Agregar" (002). Los componentes base que el tablero no usa se construyen en la primera spec que los use.

## Acceptance criteria

El tablero:

1. **AC1.** El título dice "Llevas 12 postulaciones y 10 siguen activas."
2. **AC2.** Hay cinco columnas, en este orden y con cuántas tiene cada una: Enviada (4), En revisión (3), Entrevista o prueba (2), Oferta recibida (1) y Cerrada (2).
3. **AC3.** Cada tarjeta muestra cargo, empresa, hoja de vida, fecha y etiqueta. Si tiene próxima fecha, la muestra; si está cerrada, muestra el motivo.
4. **AC4.** En cada columna van primero las que tienen próxima fecha, de la más cercana a la más lejana; después las demás, de la más reciente a la más antigua (Q5).
5. **AC5.** Las fechas de ejemplo se calculan desde el día de la visita, según el dispositivo. Las próximas caen de lunes a viernes. Si la persona vuelve otro día, se mueven con ella (Q4).
6. **AC6.** Si lo guardado en el navegador está dañado, es de otra versión o está bloqueado, se ven los ejemplos y nada falla.

El sitio:

7. **AC7.** El menú lleva a Postulaciones, Ofertas, Hojas de vida, Comunidad y Perfil, y marca dónde estás. Cada sección tiene su dirección y su nombre en la pestaña. Se puede recargar y volver atrás (Q1, Q10).
8. **AC8.** Las cinco direcciones abren directo, sin pasar por el tablero.
9. **AC9.** Una dirección que no existe dice "No encontramos esta página" y lleva al tablero (Q9).
10. **AC10.** Cada página termina con la línea del prototipo y pide a los buscadores que no la muestren (Q7).
11. **AC11.** Nada se pide a otros sitios, ningún archivo falla al cargar y se usan Fraunces y Schibsted Grotesk.
12. **AC12.** Ninguna página tiene fallas de accesibilidad que axe detecte, en computador ni en celular.
13. **AC13.** Con teclado se puede saltar el menú y recorrerlo, y siempre se ve dónde estás. Quien pide menos movimiento no ve animaciones (Q11).
14. **AC14.** En computador el menú va a la izquierda, completo y sin tapar nada. En celular va abajo, nada se sale de la pantalla y se llega a las cinco columnas (Q6).

Los comandos:

15. **AC15.** `npm run revisar` pasa si todo está bien. Falla y nombra lo que está mal si hay un color o una medida fuera de los tokens, un token distinto a `design/tokens.md` o que falta, o una parte del código que usa otra que no debe.
16. **AC16.** El candado dice qué archivo aprobado cambió o falta, también al guardar un punto en git.

Sin prueba bajo candado, por lo acordado en Q12 a Q14:

17. **AC17.** Lo temporal: la dirección principal lleva al tablero; las cuatro secciones sin construir dicen "Todavía estamos construyendo esta sección" y tienen un enlace al tablero; no aparecen "Agregar", "Avisos" ni "Ver preparación"; la tarjeta y la etiqueta no tienen flecha ni efecto al pasar el cursor. Lo cubren pruebas libres, porque cambia en las specs siguientes.
18. **AC18.** Subir un cambio publica el sitio solo si pasan `npm run revisar` y `npm test`. En el enlace real abren la dirección principal y las cinco secciones. Se comprueba a mano y se anota en `memory.md`.
19. **AC19.** Hannia aprueba cómo se ve, con una imagen de computador (1440 px) y otra de celular (390 px) junto a `vista-000-computador.png` y `vista-000-celular.png`, de `design/prototypes/`.

Límite aceptado: solo se prueba en Chrome. Antes de cerrar, el enlace se abre una vez en Safari si hay un iPhone a la mano; si no, se anota que no se probó (Q13).

## Contract

**Direcciones**, todas bajo `/ya-postule/`: `postulaciones`, `ofertas`, `hojas-de-vida`, `comunidad` y `perfil`. Pestaña: "<Sección> · Ya postulé". GitHub Pages entrega `ofertas.html` cuando piden `/ofertas`, y `404.html` cuando algo no existe (comprobado el 23 de diciembre de 2026). Por eso `npm run build` deja en `dist/` un archivo por sección y un `404.html`, todos con la misma página.

**Nombres accesibles**, por los que entran las pruebas:

| Parte | Rol y nombre |
|---|---|
| Menú | `navigation` "Principal", con los cinco enlaces. El de la sección actual lleva `aria-current="page"` |
| Contenido | un solo `main`. Recibe el foco al cambiar de sección con el menú y al usar "Saltar al contenido" |
| Título | un solo `heading` de nivel 1 por página |
| Columna | `region` cuyo nombre es su `heading` de nivel 2: "Enviada 4 postulaciones", "Oferta recibida 1 postulación". A la vista solo queda el número |
| Tarjeta | `listitem` dentro de su columna, con el cargo en un `heading` de nivel 3 |
| Enlace de la página que no existe | "Ir a tus postulaciones" |

**Fechas:** "17 dic" para la fecha de envío. "Lunes 21 dic: entregar la prueba" o "Martes 22 dic, 10:00 a. m.: entrevista" para la próxima. Meses: ene, feb, mar, abr, may, jun, jul, ago, sep, oct, nov, dic.

**Ejemplos.** Los días son "hace cuántos días se envió". La próxima fecha es el primer, segundo o tercer día de lunes a viernes después de hoy.

| Estado | Cargo | Empresa | Hoja de vida | Plataforma | Días | Además |
|---|---|---|---|---|---|---|
| Enviada | Diseño UX/UI junior | Estudio Frailejón | Diseño UX | Computrabajo | 2 | |
| Enviada | Asistente de marketing digital | Café Tres Cumbres | Marketing | LinkedIn | 3 | |
| Enviada | Diseño de contenido | Ruta Clara | Diseño UX | Sitio de la empresa | 5 | Verificada |
| Enviada | Práctica en investigación de usuarios | Lupa Social | Diseño UX | Indeed | 6 | |
| En revisión | Diseño de producto junior | Andén Digital | Diseño UX | LinkedIn | 10 | |
| En revisión | Auxiliar de comunicaciones | Fundación Río Arriba | Marketing | elempleo | 12 | |
| En revisión | Diseño visual | Taller Colibrí | Diseño UX | Magneto | 15 | |
| Entrevista o prueba | Community manager | Pan de Barrio | Marketing | Indeed | 21 | Primer día: entregar la prueba |
| Entrevista o prueba | Diseño UX/UI | Nube Andina | Diseño UX | Sitio de la empresa | 18 | Verificada. Segundo día, 10:00 a. m.: entrevista |
| Oferta recibida | Asistente de diseño | Hilo y Papel | Diseño UX | Computrabajo | 29 | Tercer día: responder la oferta |
| Cerrada | Diseño gráfico | Imprenta del Valle | Diseño UX | Computrabajo | 37 | Sin respuesta |
| Cerrada | Analista de contenido | Señal Medios | Marketing | elempleo | 44 | No seleccionada |

La persona de ejemplo es Alex Rojas ("AR" en el menú, sobre la mancha morada).

**Datos.** Siguen "Data" de `architecture.md`. Cada postulación apunta a su hoja de vida. Las dos verificadas apuntan a una oferta con sus cuatro criterios cumplidos, y "Verificada" se calcula en `reglas/`. Una postulación sin oferta es "Sin verificar". Una fecha de ejemplo se guarda como distancia al día de la visita; una que escriba la persona, como día fijo. Así los ejemplos no envejecen aunque se guarden.

**Almacenamiento.** Una sola clave, `ya-postule`, con un objeto que lleva `version`. En esta spec solo se lee, porque todavía no hay nada que cambiar. Si no existe, no se puede leer, no tiene la forma esperada o es de otra versión, se usan los ejemplos.

**`npm test`** corre las pruebas libres (Vitest, solo `src/`) y las aprobadas (Playwright, solo `pruebas/aprobadas/`). Playwright construye el sitio y lo sirve con `pruebas/servidor.mjs`, que imita a GitHub Pages.

**`npm run revisar`** corre todas sus revisiones, aunque una falle, y termina con error si alguna falló. Funciona en una copia sin `.git`. Incluye tipos, ESLint, tokens, uso entre partes y candado.

- *Valores sueltos:* en el CSS de `src/`, fuera de `tokens.css`, no hay colores ni medidas en px, rem, em, ms o s. Sí se permiten 0, %, fr, ch, vw, vh, números sin unidad y cálculos con tokens. En `@media` solo valen 420, 560, 820, 1180, 1420 y 1421 px. Los componentes no usan `style`.
- *Tokens:* cada fila de `design/tokens.md` tiene en `tokens.css` una variable con su nombre, o varias que empiezan por él si lleva más de un dato (`--icono` y `--icono-trazo`). Los colores se comparan iguales. En lo demás, los números de la fila y los de sus variables deben ser los mismos. Se exceptúan los cinco anchos de pantalla, que van en `@media`, y `radio-redondo` y `logo-aire`, que no tienen número. "En celular" se aplica hasta 820 px, como el cambio del menú.

**Candado.** `pruebas/candado.json` ya existe. En `archivos` guarda la huella (SHA-256 en hexadecimal del texto en UTF-8, con saltos de línea `\n`) de `playwright.config.ts`, `pruebas/servidor.mjs` y cada archivo de `pruebas/aprobadas/`. Un archivo nuevo sin huella se avisa sin fallar. `.githooks/pre-commit` corre `npm run revisar`, y `npm run prepare` lo activa.

## Interface

Pantallas: el tablero, cuatro secciones sin construir y la página que no existe. Modo de accesibilidad: base (D2).

- El tablero sigue `design/guide.md` y `design/tokens.md`, sin lo que quedó en Out. Las imágenes que Hannia vio al aprobar son `vista-000-computador.png`, `vista-000-celular.png` y `vista-000-seccion-sin-construir.png`, en `design/prototypes/`. Muestran el resultado esperado. El título lleva su subrayado y cada columna su mancha y su scribble, tomados de `design/formas.svg`.
- El menú conserva el orden aprobado: logo, espacio, secciones, espacio y Perfil. Deja lugar para "Agregar" (002) y "Avisos" (007).
- Entre el título y las columnas va `espacio-8` (32 px).
- La línea del prototipo cierra la página. Si la página es corta, va al fondo de la pantalla.
- Las secciones sin construir llevan solo título, frase y enlace, sin scribble, porque son temporales.
- Bordes y líneas usan `grosor-linea` (1 px).
- Los nombres largos bajan de línea y nunca se cortan.
- Una columna sin tarjetas dice "Aún no tienes postulaciones aquí". Con los ejemplos no ocurre; se cubre con una prueba libre.
- "Saltar al contenido" solo se ve al recibir el foco.
- Con transparencia reducida, `vidrio-solido`.

## Acceptance tests

En `pruebas/aprobadas/000-tablero-base/`. Son 56 pruebas. El 23 de diciembre de 2026 se ensayaron fuera del proyecto: pasaron con una página de mentira que cumplía, y fallaron donde debían al ponerle errores a propósito.

| Criterion | Test | What it proves, in plain words |
|---|---|---|
| AC1, AC2 | `tablero.spec.ts` | El título y los números coinciden con las tarjetas que hay, y las columnas están en orden |
| AC3, AC4 | `tablero.spec.ts` | Las 12 tarjetas muestran todos sus datos, en el orden acordado |
| AC5 | `tablero.spec.ts` | Las fechas son correctas un sábado, un miércoles casi a medianoche antes de fin de año, y al volver un mes después |
| AC6 | `tablero.spec.ts` | Con datos dañados, de otra versión o bloqueados, el tablero abre con los ejemplos |
| AC7 | `sitio.spec.ts` | Desde el menú se llega a cada sección, se recarga y se vuelve |
| AC8, AC9 | `sitio.spec.ts` | Los enlaces directos abren, y uno equivocado lo explica y lleva al tablero |
| AC10 | `sitio.spec.ts` | Las seis páginas dicen que es un prototipo y no salen en buscadores |
| AC11 | `sitio.spec.ts` | Letras, dibujos y código cargan desde el mismo sitio, dentro de `/ya-postule/` |
| AC12 | `accesibilidad.spec.ts` | axe no encuentra fallas en las seis páginas, en computador y en celular |
| AC13 | `accesibilidad.spec.ts` | Se puede usar el menú solo con teclado, y sin animaciones para quien lo pide |
| AC14 | `accesibilidad.spec.ts` | El menú y las columnas caben y se alcanzan en tres tamaños de computador y en un celular |
| AC15, AC16 | `revisar.spec.ts` | En copias del proyecto con errores a propósito, la revisión y el candado los encuentran y los nombran |

## Decisions that apply

- `decisions/001-react-typescript-vite.md`
- `decisions/002-datos-en-el-navegador.md`
- `decisions/004-datos-calculados.md`
- `decisions/005-cuatro-partes.md`
- `decisions/006-tokens-en-css.md`
- `decisions/007-pruebas-con-candado.md`
- `decisions/008-repositorio-publico-y-github-pages.md`

## Clarifications

- 2026-12-23. Implementación. Al ver las imágenes, Hannia pidió dejar de lado lo que se ve en celular y centrarse en publicar y terminar la versión web. No puso reparos a la imagen de computador: se toma como su visto bueno (AC19). La de celular queda sin revisar. La adaptación ya construida se queda como está, y sus pruebas siguen bajo candado (AC12, AC14).
- 2026-12-23. Aprobación. Hannia vio imágenes de cómo quedaría la 000 y aprobó los criterios, las 56 pruebas, el token `grosor-linea` y los dos detalles de separación. Confirmó el orden 000, 007, 001, 002. Desde hoy las pruebas están bajo candado.
- 2026-12-23. Grill, ronda 2. Hannia aceptó las cinco propuestas y dio por cerradas las preguntas:
  - Q10: las direcciones de cada sección y el nombre en la pestaña.
  - Q11: el enlace "Saltar al contenido", que solo aparece con Tab.
  - Q12: la spec no se cierra hasta que Hannia apruebe dos imágenes del resultado.
  - Q13: solo se prueba en Chrome; Safari, a mano si hay un iPhone.
  - Q14: las pruebas usan la versión final dentro de `/ya-postule/`, y el candado solo cubre lo que seguirá siendo cierto en las specs siguientes.
- 2026-12-23. Grill, ronda 1. Hannia aceptó las nueve propuestas:
  - Q1: las secciones que aún no existen abren en su propia dirección, con su título, "Todavía estamos construyendo esta sección" y un enlace al tablero.
  - Q2: nada parece funcionar si no funciona. "Agregar" (002), "Avisos" (007) y "Ver preparación" (001) aparecen cuando se construyan. La tarjeta y la etiqueta se ven, pero sin flecha ni efecto al pasar el cursor.
  - Q3: la dirección principal lleva al tablero hasta que exista Inicio (004). Quien abre directo el tablero lo ve con los datos de ejemplo, sin iniciar sesión, también después de la 004.
  - Q4: las próximas fechas de ejemplo caen de lunes a viernes, sin contar festivos, y se mueven con el día de la visita. Lo que la persona escriba en specs futuras conserva su fecha.
  - Q5: en cada columna van primero las que tienen fecha próxima, de la más cercana a la más lejana; después las demás, de la más reciente a la más antigua.
  - Q6: en celular, solo lo que ya dice la guía: menú abajo y columnas que se recorren de lado.
  - Q7: cada página termina con "Prototipo de un caso de estudio. Las postulaciones y las empresas son inventadas." y pide a los buscadores que no la muestren.
  - Q8: se publica solo si pasan las revisiones y las pruebas. Si algo falla, sigue en línea la última versión buena.
  - Q9: una dirección que no existe muestra el menú, "No encontramos esta página" y un enlace al tablero.
- 2026-12-23. Explore: Hannia aceptó dividir el tablero en 000 y 007, construir cada componente base en la primera spec que lo usa, y el nivel standard.
