// Cómo se arma el tablero: columnas, orden y contadores. Los contadores se cuentan al mostrar.
import { fechaDe } from './fechas';
import type { Estado, Postulacion } from './postulacion';

export const COLUMNAS: { estado: Estado; nombre: string }[] = [
  { estado: 'enviada', nombre: 'Enviada' },
  { estado: 'revision', nombre: 'En revisión' },
  { estado: 'entrevista', nombre: 'Entrevista o prueba' },
  { estado: 'oferta', nombre: 'Oferta recibida' },
  { estado: 'cerrada', nombre: 'Cerrada' },
];

/** Primero las que tienen próxima fecha, de la más cercana a la más lejana; después, de la más reciente a la más antigua. */
export function ordenar(postulaciones: Postulacion[], hoy: Date): Postulacion[] {
  const cuandoEsLaProxima = ({ proxima }: Postulacion) =>
    proxima ? fechaDe(proxima.dia, hoy).getTime() : Number.POSITIVE_INFINITY;

  return [...postulaciones].sort((a, b) => {
    const [proximaA, proximaB] = [cuandoEsLaProxima(a), cuandoEsLaProxima(b)];
    if (proximaA !== proximaB) return proximaA - proximaB;
    // El mismo día, primero la hora más temprana.
    const horas = (a.proxima?.hora ?? '').localeCompare(b.proxima?.hora ?? '');
    return horas || fechaDe(b.enviada, hoy).getTime() - fechaDe(a.enviada, hoy).getTime();
  });
}

export const cuantas = (numero: number) => (numero === 1 ? '1 postulación' : `${numero} postulaciones`);

/** Las dos partes del título: "12 postulaciones" y "10 siguen activas". */
export function resumen(postulaciones: Postulacion[]) {
  const activas = postulaciones.filter(({ estado }) => estado !== 'cerrada').length;
  return {
    total: cuantas(postulaciones.length),
    activas: activas === 1 ? '1 sigue activa' : `${activas} siguen activas`,
  };
}
