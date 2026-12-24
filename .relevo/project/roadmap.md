# Roadmap

<!--
The route of the whole project: what will exist, in which order. One glance should be enough.
Grill writes it in a new project. In an existing one it starts empty and grows with each spec.
It holds the route. The status of each spec is in `state.md`, not here.
Keep the headings and the table headers in English, exactly as they are: a program reads them.
-->

- Status: confirmed
- Updated: 2026-12-23

## Milestones

<!-- A milestone is something the user will be able to do with the product, never a technical task.
One "###" heading per milestone, in order, with the specs that lead to it. -->

### M1: Ves en un solo lugar en qué va cada postulación

| Spec | Goal | Depends on |
|---|---|---|
| 000-tablero-base | El sitio abre con su menú y muestra el tablero con postulaciones simuladas en cinco columnas | none |
| 007-tablero-completo | Buscas y filtras tus postulaciones, ves lo próximo y tus avisos, lees un mensaje de ánimo con la línea de apoyo, y sabes qué pasa mientras carga o sin conexión | 000 |
| 001-seguir-postulacion | Abres una postulación, cambias su estado, escribes tu nota, ves si la oferta está verificada y por qué, y cómo prepararte si tienes entrevista o prueba | 007 |

### M2: Agregas una postulación sin perder tiempo

| Spec | Goal | Depends on |
|---|---|---|
| 002-agregar-postulacion | Creas tu cuenta y llenas el tablero vacío conectando tus plataformas o el correo, con un enlace o a mano | 007 |
| 006-hojas-de-vida | Ves tus hojas de vida, en cuántas postulaciones usaste cada una, y las renombras, reemplazas o eliminas | 002 |

### M3: Sabes si una oferta es confiable antes de dar tus datos

| Spec | Goal | Depends on |
|---|---|---|
| 003-ofertas-verificadas | Recorres las ofertas verificadas y las de otras plataformas, ves el detalle con sus criterios, revisas una oferta que te llegó por otro lado con cuatro preguntas y pasas una al tablero | 001 |

### M4: Buscas empleo en compañía

| Spec | Goal | Depends on |
|---|---|---|
| 005-comunidad | Lees, escribes y respondes en la comunidad con seudónimo, y reportas lo que va contra las reglas | 007 |

## Not placed yet

<!-- Specs that exist or are planned but belong to no milestone. In an existing project, new work lands here first. -->

| Spec | Goal | Depends on |
|---|---|---|
| 004-pantallas-de-apoyo | Inicio, iniciar sesión, cómo verificamos, confirmación de guardado, perfil con tus plataformas y privacidad | 002, 003 |
