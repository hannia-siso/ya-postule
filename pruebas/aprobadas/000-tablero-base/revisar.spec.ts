// Prueba "npm run revisar" en copias del proyecto, para no tocar el de verdad.
import { expect, test } from '@playwright/test';
import { execSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const PROYECTO = process.cwd();
const NO_COPIAR = new Set(['node_modules', '.git', 'dist', 'test-results', 'playwright-report']);
const APROBADAS = 'pruebas/aprobadas/000-tablero-base';

let copia = '';

test.describe.configure({ timeout: 90_000 });

test.beforeEach(() => {
  copia = mkdtempSync(path.join(tmpdir(), 'ya-postule-'));
  cpSync(PROYECTO, copia, {
    recursive: true,
    filter: (origen) => !NO_COPIAR.has(path.relative(PROYECTO, origen)),
  });
  symlinkSync(path.join(PROYECTO, 'node_modules'), path.join(copia, 'node_modules'), 'junction');
});

test.afterEach(() => {
  // Primero el acceso a node_modules, para no borrar nunca los de verdad.
  unlinkSync(path.join(copia, 'node_modules'));
  rmSync(copia, { recursive: true, force: true });
});

const en = (archivo: string) => path.join(copia, archivo);

function correr(comando: string) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  try {
    return { bien: true, salida: execSync(comando, { cwd: copia, env, encoding: 'utf8', stdio: 'pipe' }) };
  } catch (e) {
    const { stdout, stderr } = e as { stdout: string; stderr: string };
    return { bien: false, salida: stdout + stderr };
  }
}

test('AC15: pasa cuando todo está bien, aunque cambie el tipo de salto de línea', () => {
  const archivo = en(`${APROBADAS}/tablero.spec.ts`);
  const texto = readFileSync(archivo, 'utf8');
  writeFileSync(archivo, texto.includes('\r\n') ? texto.replaceAll('\r\n', '\n') : texto.replaceAll('\n', '\r\n'));
  const { bien, salida } = correr('npm run revisar');
  expect(bien, salida).toBe(true);
});

test('AC15: encuentra colores y medidas que no están en los tokens', () => {
  writeFileSync(en('src/estilos/color-suelto.css'), '.a { color: #123456; }\n');
  writeFileSync(en('src/estilos/medida-suelta.css'), '.b { margin: 13px; }\n');
  const { bien, salida } = correr('npm run revisar');
  expect(bien).toBe(false);
  expect(salida).toContain('color-suelto.css');
  expect(salida).toContain('medida-suelta.css');
});

test('AC15: encuentra un token con otro valor y uno que falta', () => {
  const archivo = en('src/estilos/tokens.css');
  const antes = readFileSync(archivo, 'utf8');
  const despues = antes.replace(/(--accion:\s*)#46337a/i, '$1#46337b').replace(/--espacio-9:[^;]*;/, '');
  expect(despues).toContain('#46337b');
  expect(despues).not.toContain('--espacio-9:');
  writeFileSync(archivo, despues);
  const { bien, salida } = correr('npm run revisar');
  expect(bien).toBe(false);
  expect(salida).toMatch(/\baccion\b/);
  expect(salida).toContain('espacio-9');
});

test('AC15: encuentra partes del código que usan otra que no deben', () => {
  writeFileSync(en('src/datos/dato-ajeno.ts'), 'export const dato = 1;\n');
  writeFileSync(en('src/componentes/cruce-componente.ts'), "export { dato } from '../datos/dato-ajeno';\n");
  writeFileSync(en('src/reglas/cruce-regla.ts'), "import { dato } from '../datos/dato-ajeno';\nexport const doble = dato * 2;\n");
  const { bien, salida } = correr('npm run revisar');
  expect(bien).toBe(false);
  expect(salida).toContain('cruce-componente');
  expect(salida).toContain('cruce-regla');
});

test('AC16: el candado dice qué archivo aprobado cambió o falta', () => {
  appendFileSync(en(`${APROBADAS}/tablero.spec.ts`), '// un cambio\n');
  appendFileSync(en('playwright.config.ts'), '// un cambio\n');
  rmSync(en(`${APROBADAS}/sitio.spec.ts`));
  const { bien, salida } = correr('npm run revisar');
  expect(bien).toBe(false);
  expect(salida).toContain('tablero.spec.ts');
  expect(salida).toContain('playwright.config.ts');
  expect(salida).toContain('sitio.spec.ts');
});

test('AC16: al guardar un punto en git, el candado avisa', () => {
  const git = 'git -c user.name=prueba -c user.email=prueba@example.com -c commit.gpgsign=false';
  expect(correr('git init --quiet && npm run prepare && git add -A').bien).toBe(true);
  appendFileSync(en(`${APROBADAS}/tablero.spec.ts`), '// un cambio\n');
  const { bien, salida } = correr(`git add -A && ${git} commit --quiet -m prueba`);
  expect(bien).toBe(false);
  expect(salida).toContain('tablero.spec.ts');
});
