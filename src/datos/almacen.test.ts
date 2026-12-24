import { afterEach, describe, expect, it, vi } from 'vitest';
import { CLAVE, leerDatos } from './almacen';
import { EJEMPLOS } from './ejemplos';

const guardar = (texto: string | null) =>
  vi.stubGlobal('window', { localStorage: { getItem: (clave: string) => (clave === CLAVE ? texto : null) } });

afterEach(() => vi.unstubAllGlobals());

describe('lectura de lo guardado', () => {
  it('usa los ejemplos si no hay nada', () => {
    guardar(null);
    expect(leerDatos()).toBe(EJEMPLOS);
  });

  it('usa lo guardado si tiene la forma y la versión', () => {
    const otros = { ...EJEMPLOS, postulaciones: EJEMPLOS.postulaciones.slice(0, 2) };
    guardar(JSON.stringify(otros));
    expect(leerDatos()).toEqual(otros);
  });

  it.each([
    ['está dañado', '{esto no es'],
    ['es de otra versión', JSON.stringify({ ...EJEMPLOS, version: 99 })],
    ['es null', 'null'],
    ['le falta una lista', JSON.stringify({ version: 1, perfil: { nombre: 'A' } })],
    ['tiene un estado que no existe', JSON.stringify(conPrimera({ estado: 'perdida' }))],
    ['apunta a una hoja de vida que no está', JSON.stringify(conPrimera({ hojaId: 'otra' }))],
    ['tiene una fecha rara', JSON.stringify(conPrimera({ enviada: { tipo: 'fijo', fecha: 'ayer' } }))],
  ])('usa los ejemplos si %s', (_, texto) => {
    guardar(texto);
    expect(leerDatos()).toBe(EJEMPLOS);
  });

  it('usa los ejemplos si el navegador bloquea el almacenamiento', () => {
    vi.stubGlobal('window', {
      get localStorage(): Storage {
        throw new Error('bloqueado');
      },
    });
    expect(leerDatos()).toBe(EJEMPLOS);
  });
});

function conPrimera(cambio: Record<string, unknown>) {
  const [primera, ...resto] = EJEMPLOS.postulaciones;
  return { ...EJEMPLOS, postulaciones: [{ ...primera, ...cambio }, ...resto] };
}
