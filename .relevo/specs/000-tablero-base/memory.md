# Memory: 000-tablero-base

## Now

- Step: implement — la spec está definida y aprobada; no hay nada construido
- Receiving role: implementer · mid tier
- Next step: la tarea 1 de `plan.md`, crear el proyecto. Después, la 2: correr las pruebas aprobadas y ver que fallan porque falta el sitio
- Open questions: none
- Relevant files:
  - `spec.md` y `plan.md`, en esta carpeta. Las notas del plan avisan de los tropiezos que ya se vieron en el ensayo
  - `pruebas/aprobadas/000-tablero-base/`, `playwright.config.ts` y `pruebas/servidor.mjs`: bajo candado, no se cambian
  - `design/prototypes/vista-000-*.png`: lo que Hannia vio al aprobar
- How to verify: no hay `package.json`, así que aún no corre ninguna prueba. Desde la raíz, este comando no debe decir nada; si nombra un archivo, cambió después del candado:
  `node -e "const f=require('fs'),c=require('crypto');for(const [a,h] of Object.entries(JSON.parse(f.readFileSync('pruebas/candado.json','utf8')).archivos))if(!f.existsSync(a)||c.createHash('sha256').update(f.readFileSync(a,'utf8').replaceAll('\r\n','\n')).digest('hex')!==h)console.log(a)"`

## Log

### 2026-12-23 · planner

- Done: se exploró, se preguntó (Q1 a Q14) y se definió la spec. Hannia aprobó los criterios y las 56 pruebas, y se puso el candado.
- Decisions:
  - El tablero se dividió en 000 y 007 porque junto no cabía en una spec. Hannia vio que al principio se verá incompleto y prefirió seguir con este orden.
  - Las pruebas aprobadas entran por nombres accesibles y no exigen nada temporal, para que las specs siguientes no tengan que cambiarlas.
  - Las pruebas se ensayaron fuera del proyecto, con una página de mentira: pasaron las 56 y detectaron los errores puestos a propósito. Ese ensayo no se guardó; no es código del sitio.
- Left undone: Hannia debe activar GitHub Pages (Settings, Pages, Source: GitHub Actions) antes de la tarea 9. No se sabe si ya lo hizo.
