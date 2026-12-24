# Plan 000: tablero-base

## Tasks

- [x] 1. Crear el proyecto en la raíz: Vite, React, TypeScript 6 y React Router, con `"type": "module"`, base `/ya-postule/`, las cuatro partes de `src/` y los comandos `dev`, `build`, `test`, `revisar` y `prepare` (todos)
- [x] 2. Instalar Vitest, Playwright y axe, y correr las pruebas aprobadas. Deben fallar porque falta el sitio, no por un error de las pruebas (todos)
- [ ] 3. `src/estilos/tokens.css`, las dos fuentes, los estilos generales y los dibujos de `design/formas.svg` (AC11, AC15)
- [x] 4. `npm run revisar`, el candado y el aviso al guardar en git (AC15, AC16)
- [x] 5. `reglas/` y `datos/`: los 12 ejemplos, sus fechas, el orden, "Verificada", los contadores y la lectura de lo guardado, con pruebas libres (AC1 a AC6)
- [x] 6. El marco del sitio: menú, "Saltar al contenido", direcciones, pestaña, foco al cambiar de sección, línea final, secciones sin construir y página que no existe (AC7 a AC10, AC13, AC17)
- [x] 7. Columna, tarjeta y etiqueta, y la pantalla del tablero con su título (AC1 a AC4, AC17)
- [x] 8. Tamaños de pantalla, menos movimiento y menos transparencia (AC12 a AC14)
- [ ] 9. La publicación: un archivo por sección, `404.html` y el flujo de GitHub que publica solo si todo pasa. Comprobar el enlace real (AC8, AC18). *Hecho lo local; falta subir los cambios y comprobar el enlace*
- [x] 10. Recorrer el sitio con teclado, sacar las dos imágenes y mostrárselas a Hannia (AC13, AC19)

## Dropped

## Notes for the implementer

- **No cambies** `playwright.config.ts`, `pruebas/servidor.mjs`, `pruebas/candado.json` ni nada de `pruebas/aprobadas/`. Están bajo candado. Si una prueba parece equivocada, para y escala.
- **Paso de Hannia antes de la tarea 9:** activar GitHub Pages (en el repositorio, Settings, Pages, Source: GitHub Actions). Sin eso, la publicación falla.
- El prototipo sirve para ver, nunca para copiar su código.
- El texto que solo leen los lectores de pantalla suele ir con `position: absolute`. Dentro del tablero, que se recorre de lado, ensancha toda la página si su contenedor no tiene `position: relative`. Pasó en el ensayo.
- Las manchas y los scribbles se miden en %, vw o con cálculos sobre tokens, porque sus medidas en px no son tokens.
- `main` recibe el foco por código: no debe mostrar contorno.
- Vitest solo debe mirar `src/`; si no, intenta correr las pruebas de Playwright. Para revisar textos en las pruebas libres basta `react-dom/server`, sin otra dependencia.
- Los scripts de revisión van en `herramientas/`, en Node y sin dependencias nuevas.
- `.githooks/pre-commit` necesita permiso de ejecución también para GitHub: en Windows, `git update-index --chmod=+x .githooks/pre-commit`.
- `prepare` no debe fallar donde no hay git.
- El flujo de GitHub usa el Chrome que ya trae la máquina `ubuntu-latest`, y solo los permisos que pide publicar en Pages.
