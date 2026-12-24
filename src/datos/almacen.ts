// La única parte del sitio que toca el almacenamiento del navegador.
import type { Datos } from '../reglas/postulacion';
import { EJEMPLOS, VERSION } from './ejemplos';
import { tieneForma } from './forma';

// En GitHub Pages los proyectos de una cuenta comparten el almacenamiento: la clave lleva el nombre del nuestro.
export const CLAVE = 'ya-postule';

/** Lo guardado; si no existe, está dañado, es de otra versión o está bloqueado, los ejemplos. */
export function leerDatos(): Datos {
  try {
    const guardado: unknown = JSON.parse(window.localStorage.getItem(CLAVE) ?? 'null');
    return tieneForma(guardado, VERSION) ? guardado : EJEMPLOS;
  } catch {
    return EJEMPLOS;
  }
}
