// La etiqueta de verificación (D10). Abrir los cuatro criterios llega con la spec 001:
// hasta entonces no tiene flecha ni se puede tocar.
import { Dibujo } from './Dibujo';
import './Etiqueta.css';

export function Etiqueta({ verificada }: { verificada: boolean }) {
  return (
    <p className={verificada ? 'etiqueta etiqueta--verificada' : 'etiqueta'}>
      <Dibujo nombre={verificada ? 'si' : 'no'} />
      {verificada ? 'Verificada' : 'Sin verificar'}
    </p>
  );
}
