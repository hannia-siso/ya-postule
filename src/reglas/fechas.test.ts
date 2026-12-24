import { describe, expect, it } from 'vitest';
import { fechaCorta, fechaDe, textoProxima } from './fechas';

const viernes = new Date(2026, 11, 18, 23, 59);
const domingo = new Date(2026, 11, 20, 0, 1);

describe('fechas', () => {
  it('cuenta hacia atrás cruzando el año', () => {
    expect(fechaCorta(fechaDe({ tipo: 'hace', dias: 3 }, new Date(2027, 0, 1)))).toBe('29 dic');
  });

  it('salta el fin de semana desde un viernes y desde un domingo', () => {
    expect(fechaCorta(fechaDe({ tipo: 'habil', orden: 1 }, viernes))).toBe('21 dic');
    expect(fechaCorta(fechaDe({ tipo: 'habil', orden: 3 }, domingo))).toBe('23 dic');
  });

  it('deja quieta la fecha que escribió la persona', () => {
    expect(fechaCorta(fechaDe({ tipo: 'fijo', fecha: '2027-03-05' }, viernes))).toBe('5 mar');
  });

  it('escribe la próxima fecha con y sin hora', () => {
    const dia = { tipo: 'fijo', fecha: '2026-12-22' } as const;
    expect(textoProxima({ dia, accion: 'entrevista' }, viernes)).toBe('Martes 22 dic: entrevista');
    expect(textoProxima({ dia, hora: '14:30', accion: 'entrevista' }, viernes)).toBe(
      'Martes 22 dic, 2:30\u00a0p.\u00a0m.: entrevista',
    );
  });
});
