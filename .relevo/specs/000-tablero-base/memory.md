# Memory: 000-tablero-base

## Now

- Step: review — construido, publicado y comprobado en https://hannia-siso.github.io/ya-postule/
- Receiving role: reviewer · strong tier
- Next step: la revisión de la spec 000
- Open questions: none
- Relevant files:
  - `spec.md` (ver "Clarifications": el celular) y `plan.md`, en esta carpeta
  - `resultado-computador.png` y `resultado-celular.png`, en esta carpeta, frente a `design/prototypes/vista-000-*.png`
  - `src/`, `herramientas/` y `.github/workflows/publicar.yml`: todo lo construido
- How to verify: desde la raíz, `npm run revisar` (debe decir "Todo está bien.") y `npm test` (27 pruebas libres y 56 aprobadas). La primera vez, antes, `npm ci`
- Not checked: Safari (no se probó), lectores de pantalla y que una publicación con pruebas en rojo se detenga (lo da el flujo, no se ensayó). La vista en celular no la revisó Hannia

## Log

### 2026-12-23 · planner

- Done: se exploró, se preguntó (Q1 a Q14) y se definió la spec. Hannia aprobó los criterios y las 56 pruebas, y se puso el candado.
- Decisions:
  - El tablero se dividió en 000 y 007 porque junto no cabía en una spec. Hannia vio que al principio se verá incompleto y prefirió seguir con este orden.
  - Las pruebas aprobadas entran por nombres accesibles y no exigen nada temporal, para que las specs siguientes no tengan que cambiarlas.
  - Las pruebas se ensayaron fuera del proyecto, con una página de mentira: pasaron las 56 y detectaron los errores puestos a propósito. Ese ensayo no se guardó; no es código del sitio.
- Left undone: Hannia debe activar GitHub Pages (Settings, Pages, Source: GitHub Actions) antes de la tarea 9. No se sabe si ya lo hizo.

### 2026-12-23 · implementer

- Done: las 10 tareas del plan. Las 56 pruebas aprobadas se vieron fallar antes de construir y ahora pasan, igual que las revisiones y las 27 libres. Se recorrió con teclado, y se probaron nombres muy largos y menos transparencia.
- Decisions (locales, del implementador):
  - **Dependencias:** además de las que nombra la spec, solo las que trae esa base (`react-dom`, el plugin de React para Vite, los paquetes de ESLint y los tipos).
  - **Fraunces** va en la variante completa, porque la normal no trae los ejes SOFT y WONK que pide el token.
  - **Dibujos:** solo los que se usan, copiados de `design/formas.svg` a `src/componentes/formas.svg` y puestos una vez en la página, para que el color lo dé el CSS.
  - **Tablero:** el grupo de columnas recibe el foco ("Tu tablero") para recorrerlo con teclado. En pantallas anchas es una parada de Tab de más; a cambio no depende de cada navegador.
  - **Título:** "y 10 siguen activas." baja entera, como en las imágenes aprobadas.
  - **Menú:** deja arriba de las secciones el alto de "Agregar". El logo no es un enlace, porque Inicio no existe todavía.
  - **Tarjeta:** los lectores de pantalla oyen "Hoja de vida:" y "Enviada el" donde a la vista hay un ícono.
  - **Datos:** un día puede ser `hace` (ejemplos), `habil` (próximas de los ejemplos) o `fijo` (lo que escriba la persona). La versión es 1 y `datos/forma.ts` revisa la forma.
  - **Revisiones:** `tokens.css` solo declara variables que estén en `tokens.md`. Los tipos y ESLint no miran `pruebas/`, que están bajo candado.
  - **Publicación:** se publica la misma carpeta `dist/` que pasó las pruebas. Node 26.
- Left undone: nada del plan.
- Publicación (mismo día, con el sí de Hannia): GitHub Pages ya estaba activo. Se subió el punto beee340; el flujo pasó las revisiones y las pruebas y publicó. AC18: en el enlace real, la dirección principal y las cinco secciones responden 200, con sus títulos y las 12 tarjetas, sin pedir nada a otros sitios; una dirección que no existe responde 404 con su página. Comprobado con Chrome sin ventana.
- AC19: ver "Clarifications". AC18 y AC19 ya no quedan pendientes.
