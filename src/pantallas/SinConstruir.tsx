// Temporal: las secciones que todavía no existen. Sin scribble, porque se reemplazan.
import { Link } from 'react-router';
import { useNombreDePestana } from './useNombreDePestana';
import './Aparte.css';

export function SinConstruir({ seccion }: { seccion: string }) {
  useNombreDePestana(seccion);
  return (
    <>
      <h1>{seccion}</h1>
      <p className="aparte__frase">Todavía estamos construyendo esta sección.</p>
      <Link className="aparte__enlace enlace" to="/postulaciones">
        Ir a tus postulaciones
      </Link>
    </>
  );
}
