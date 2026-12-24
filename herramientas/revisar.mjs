// npm run revisar: corre todas las revisiones, aunque una falle, y termina con error si alguna falló.
// No usa git, así que funciona también en una copia del proyecto sin .git.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { revisarCandado } from './candado.mjs';
import { RAIZ } from './comun.mjs';
import { revisarPartes } from './partes.mjs';
import { revisarTokens } from './tokens.mjs';
import { revisarValores } from './valores.mjs';

function correr(script, ...argumentos) {
  const ruta = path.join(RAIZ, 'node_modules', script);
  const { status, stdout, stderr } = spawnSync(process.execPath, [ruta, ...argumentos], {
    cwd: RAIZ,
    encoding: 'utf8',
  });
  if (status === 0) return [];
  return [`${stdout}${stderr}`.trim() || `terminó con el código ${status}`];
}

const avisos = [];
const revisiones = [
  ['Tipos', () => correr('typescript/bin/tsc', '--project', 'tsconfig.json', '--pretty', 'false')],
  ['ESLint', () => correr('eslint/bin/eslint.js', '.')],
  ['Valores fuera de los tokens', revisarValores],
  ['Tokens iguales a design/tokens.md', revisarTokens],
  ['Uso entre las partes del código', revisarPartes],
  ['Candado de las pruebas aprobadas', () => revisarCandado((aviso) => avisos.push(aviso))],
];

let fallaron = 0;
for (const [nombre, revisar] of revisiones) {
  let errores;
  try {
    errores = revisar();
  } catch (error) {
    errores = [`la revisión no se pudo correr: ${error.message}`];
  }
  console.log(`${errores.length ? '✗' : '✓'} ${nombre}`);
  for (const error of errores) console.log(`    ${error}`);
  if (errores.length) fallaron += 1;
}

for (const aviso of avisos) console.log(`Aviso: ${aviso}`);
console.log(fallaron ? `\nFallaron ${fallaron} revisiones.` : '\nTodo está bien.');
process.exitCode = fallaron ? 1 : 0;
