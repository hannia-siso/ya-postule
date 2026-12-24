import { Link } from 'react-router';
import { useNombreDePestana } from './useNombreDePestana';
import './Aparte.css';

const TITULO = 'No encontramos esta página';

export function NoEncontrada() {
  useNombreDePestana(TITULO);
  return (
    <>
      <h1>{TITULO}</h1>
      <Link className="aparte__enlace enlace" to="/postulaciones">
        Ir a tus postulaciones
      </Link>
    </>
  );
}
