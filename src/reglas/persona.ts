/** "Alex Rojas" es "AR": la primera letra del primer nombre y la del siguiente. */
export const iniciales = (nombre: string) =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toLocaleUpperCase('es'))
    .join('');
