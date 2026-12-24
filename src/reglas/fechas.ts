// Las fechas se calculan con el día del dispositivo de quien visita.
import type { Dia, Proxima } from './postulacion';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const correr = (fecha: Date, dias: number) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias);

/** El primer, segundo, tercer... día de lunes a viernes después de hoy. No cuenta festivos. */
function diaHabil(hoy: Date, orden: number): Date {
  let fecha = correr(hoy, 0);
  for (let contados = 0; contados < orden; ) {
    fecha = correr(fecha, 1);
    if (fecha.getDay() !== 0 && fecha.getDay() !== 6) contados += 1;
  }
  return fecha;
}

export function fechaDe(dia: Dia, hoy: Date): Date {
  switch (dia.tipo) {
    case 'hace':
      return correr(hoy, -dia.dias);
    case 'habil':
      return diaHabil(hoy, dia.orden);
    case 'fijo': {
      const [anio, mes, numero] = dia.fecha.split('-').map(Number);
      return new Date(anio, mes - 1, numero);
    }
  }
}

/** "17 dic" */
export const fechaCorta = (fecha: Date) => `${fecha.getDate()} ${MESES[fecha.getMonth()]}`;

/** "10:00 a. m." */
function horaLarga(hora: string): string {
  const [horas, minutos] = hora.split(':');
  const tarde = Number(horas) >= 12;
  // Los espacios que no se parten evitan que la hora quede en dos renglones.
  return `${Number(horas) % 12 || 12}:${minutos}\u00a0${tarde ? 'p.' : 'a.'}\u00a0m.`;
}

/** "Martes 22 dic, 10:00 a. m.: entrevista" */
export function textoProxima({ dia, hora, accion }: Proxima, hoy: Date): string {
  const fecha = fechaDe(dia, hoy);
  const cuando = `${DIAS[fecha.getDay()]} ${fechaCorta(fecha)}`;
  return `${cuando}${hora ? `, ${horaLarga(hora)}` : ''}: ${accion}`;
}
