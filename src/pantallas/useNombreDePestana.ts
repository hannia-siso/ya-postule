import { useEffect } from 'react';

/** "<Sección> · Ya postulé" */
export function useNombreDePestana(seccion: string) {
  useEffect(() => {
    document.title = `${seccion} · Ya postulé`;
  }, [seccion]);
}
