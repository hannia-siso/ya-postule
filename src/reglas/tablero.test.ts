import { describe, expect, it } from 'vitest';
import type { Postulacion } from './postulacion';
import { cuantas, ordenar, resumen } from './tablero';
import { esVerificada } from './verificada';

const hoy = new Date(2026, 11, 19);

const postulacion = (id: string, dias: number, extra: Partial<Postulacion> = {}): Postulacion => ({
  id,
  cargo: id,
  empresa: id,
  plataforma: 'Indeed',
  enviada: { tipo: 'hace', dias },
  estado: 'enviada',
  hojaId: 'h',
  ...extra,
});

const con = (orden: number, hora?: string) => ({ proxima: { dia: { tipo: 'habil', orden } as const, hora, accion: 'x' } });

describe('orden de una columna', () => {
  it('pone primero las que tienen próxima fecha y después las más recientes', () => {
    const lista = [
      postulacion('vieja', 20),
      postulacion('lejana', 1, con(3)),
      postulacion('reciente', 2),
      postulacion('cercana', 30, con(1)),
      postulacion('cercana-tarde', 2, con(1, '15:00')),
    ];
    expect(ordenar(lista, hoy).map((p) => p.id)).toEqual(['cercana', 'cercana-tarde', 'lejana', 'reciente', 'vieja']);
  });
});

describe('contadores', () => {
  it('habla en singular cuando hay una', () => {
    expect(cuantas(1)).toBe('1 postulación');
    expect(resumen([postulacion('a', 1)])).toEqual({ total: '1 postulación', activas: '1 sigue activa' });
  });

  it('no cuenta las cerradas como activas', () => {
    const lista = [postulacion('a', 1), postulacion('b', 1, { estado: 'cerrada' })];
    expect(resumen(lista)).toEqual({ total: '2 postulaciones', activas: '1 sigue activa' });
  });
});

describe('oferta verificada', () => {
  const criterios = { nit: true, correoDeEmpresa: true, sinCobros: true, salarioYFunciones: true };

  it('pide los cuatro criterios', () => {
    expect(esVerificada({ id: 'o', criterios })).toBe(true);
    expect(esVerificada({ id: 'o', criterios: { ...criterios, sinCobros: false } })).toBe(false);
  });

  it('sin oferta es sin verificar', () => {
    expect(esVerificada(undefined)).toBe(false);
  });
});
