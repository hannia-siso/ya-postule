// "Verificada" se calcula de los cuatro criterios de la oferta; nunca se guarda.
import type { Oferta } from './postulacion';

/** Una postulación sin oferta es "Sin verificar". */
export function esVerificada(oferta: Oferta | undefined): boolean {
  if (!oferta) return false;
  const { nit, correoDeEmpresa, sinCobros, salarioYFunciones } = oferta.criterios;
  return nit && correoDeEmpresa && sinCobros && salarioYFunciones;
}
