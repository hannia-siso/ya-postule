// Activa el aviso del candado al guardar en git. No falla donde no hay git.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Solo si este proyecto es la raíz de su repositorio: nunca se toca el de una carpeta de arriba.
if (existsSync(path.join(raiz, '.git'))) {
  try {
    execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: raiz, stdio: 'ignore' });
  } catch {
    console.warn('No se pudo activar el aviso de git. El proyecto funciona igual.');
  }
}
