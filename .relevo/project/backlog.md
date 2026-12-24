# Backlog

<!--
Everything that was set aside on purpose, so it is neither lost nor built by accident.
Any role may add a line. Only the user decides what leaves this file and becomes work.
-->

## Pending

<!-- Ideas that came up outside their stage, cases a review found that the spec did not cover, questions parked on purpose. -->

| Date | From | Item |
|---|---|---|
| 2026-12-12 | Grill | Pruebas de usabilidad del prototipo con 3 a 5 personas de 18 a 31 años. Hannia las descartó para la entrega del 14 por falta de tiempo. Deben validar conectar el correo y la verificación. |
| 2026-12-12 | Grill | Adaptación del prototipo a celular, después de esas pruebas (Q2). |
| 2026-12-12 | Grill | Extensión del navegador para agregar una oferta con un clic (Q8). |
| 2026-12-12 | Grill | Piezas del caso de estudio que no son código y no caben en una spec, para antes del 14: matriz de competidores (faltan 6 de 7), persona, recorrido, logo y texto final. |
| 2026-12-13 | Grill, para Design | Wireframes: Hannia los hace a mano, en formato de computador; sirven fotos. Orden: tablero, detalle de la postulación, agregar una postulación, detalle de la oferta. Falta en el PDF la pantalla de conectar el correo (Q10). Lo que Hannia no alcance a dibujar lo propone el planificador y ella lo corrige. |
| 2026-12-13 | Grill, para Design | La etiqueta "Verificada" debe verse como algo que se puede tocar: en Lyssna nadie hizo clic en el sello de Computrabajo. |
| 2026-12-13 | Grill, para Design | Logo: Hannia trae una idea y se construye en conjunto, después de las pantallas. Sugerencia sin aprobar: que la tilde de la "é" sea una marca de visto. No se comprobó si el dominio está libre. Hecho el 22 de diciembre, con una hojita como tilde (`design/guide.md`, D55). El dominio sigue sin comprobarse. |
| 2026-12-13 | Grill | El PDF y la propuesta en Google Docs aún mencionan entrevistas, Figma, pruebas del 13 y "validar" el prototipo. Nada de eso aplica: no copiarlo al caso de estudio. |
| 2026-12-13 | Design | Hannia decidió no seguir la fecha del 14 de diciembre y trabajar a ritmo normal. `state.md` aún la da por vigente; `product.md` ya se corrigió el 19 de diciembre. De esa fecha dependían descartar las pruebas de usabilidad (y con ellas la adaptación a celular) y el orden de recorte de las specs 004 y 003. Falta que Hannia diga si retoma algo de eso. |
| 2026-12-19 | Design | Los wireframes de Hannia traen funciones que Grill no incluía: buscar ofertas sin verificar de otras plataformas, adjuntar y editar hojas de vida, un bot que enseña a hacerlas, favoritos, alertas y perfil con foto y carrera. Aceptó casi todo (`design/guide.md`, D13 a D21) y ya está en `product.md`. Quedan para una fase posterior el editor de hojas de vida y el bot (D14). `roadmap.md` aún no incluye las secciones Ofertas (con las sin verificar) y Hojas de vida: se actualiza cuando cierren D15 y D25. |
| 2026-12-20 | Design | La comunidad entró al alcance (D34), aunque Grill la había dejado fuera y no viene de la investigación. `product.md` y `roadmap.md` ya se cambiaron (D37). `state.md` debe sumar las specs 005 y 006 en el próximo `/rv-handoff`. |
| 2026-12-20 | Design | Hannia decidió presentar conectar plataformas (D29) como una función real del producto, no como concepto. |
| 2026-12-22 | Design | "Cómo cuidamos tus datos" no dice quién responde por los datos (D51). Antes de publicar la app con datos reales, la ley pide nombre, ciudad, dirección, correo y teléfono de quien responde, cómo hacer una petición y los plazos: 10 días hábiles para preguntas y 15 para reclamos (Ley 1581 de 2012, Decreto 1377 de 2013). También: que lo revise alguien de derecho, confirmar si la ley cambió (en 2026 había proyectos de reforma) y decidir qué pasa con menores de 18. |
| 2026-12-22 | Design | El prototipo no muestra cómo cambiar a mano el estado de una postulación, ni cómo elegir el motivo al cerrarla (Q11, D35). Se diseña en la spec 001, con el botón que pide D2 como alternativa a arrastrar. |
| 2026-12-23 | Spec 000 | Antes de poner el enlace en el portafolio: terminar la 002, para que "Agregar" exista (Q2), y decidir la imagen y el texto que aparecen al compartirlo en LinkedIn o WhatsApp. |
| 2026-12-23 | Spec 000 | Las próximas fechas de ejemplo no tienen en cuenta los festivos de Colombia, así que una entrevista puede caer en uno (Q4). |
| 2026-12-23 | Spec 000 | Hannia pidió dejar de lado lo que se ve en celular y centrarse en la versión web. Antes de definir la 007, confirmar si vale también para las specs siguientes y qué pasa con sus criterios y pruebas de celular. |

## Debt

<!-- What a spec left less clean than it should be: duplication, inconsistent patterns, shortcuts. Written when a spec closes.
When this list gets heavy, the close step suggests a cleanup session. The user may skip it; the list stays. -->

| Date | Spec | Item |
|---|---|---|
| | | |

## Relevo itself

<!-- Rules of the framework that got in the way, were unclear, or were missing while working on this project. -->

| Date | Where | What happened |
|---|---|---|
| 2026-12-10 | `templates/product.md` | La plantilla no tiene un lugar para la evidencia de usuarios (pruebas, entrevistas). En un proyecto de UX esa evidencia es central, así que se agregó una sección "Evidencia" a `product.md`. |
| 2026-12-10 | `stages/explore.md`, niveles | Este proyecto es un caso de estudio UX/UI cuyo entregable podría ser un prototipo en Figma y no código. Relevo asume que se construye una aplicación en código (Arquitectura, specs, pruebas bloqueadas) y no dice qué hacer cuando no es así. |
| 2026-12-11 | `commands/handoff.md` | Remite a `.relevo/framework/rules.md`, que no existe. Las reglas están en `AGENTS.md`. |
| 2026-12-19 | `stages/design.md` | La etapa pide cerrar el brief antes de mostrar algo y luego comparar tres direcciones. Hannia pidió ver la pantalla representativa para poder responder, y con esa sola propuesta ya eligió color, vidrio y tipografía. La etapa no dice qué hacer cuando la dirección queda elegida antes de las tres. |
| 2026-12-22 | `stages/design.md`, `templates/tokens.md` | No hay un lugar para los dibujos propios (manchas, scribbles, íconos), y quien construye no puede copiar del prototipo. Se creó `design/formas.svg`. |
| 2026-12-23 | `stages/spec-000.md`, `stages/design.md` | Piden construir todos los componentes base en la spec 000. Con 16 componentes, más montar el proyecto y publicar, no cabe en unas diez tareas. Hannia aceptó construir cada uno en la primera spec que lo usa. |
