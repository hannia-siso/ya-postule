// Cada pantalla tiene su propia dirección, bajo /ya-postule/.
import { Navigate, type RouteObject } from 'react-router';
import { Marco } from './pantallas/Marco';
import { NoEncontrada } from './pantallas/NoEncontrada';
import { SinConstruir } from './pantallas/SinConstruir';
import { Tablero } from './pantallas/Tablero';

export const rutas: RouteObject[] = [
  {
    path: '/',
    element: <Marco />,
    children: [
      // Temporal: la dirección principal lleva al tablero hasta que exista Inicio (spec 004).
      { index: true, element: <Navigate to="/postulaciones" replace /> },
      { path: 'postulaciones', element: <Tablero /> },
      { path: 'ofertas', element: <SinConstruir seccion="Ofertas" /> },
      { path: 'hojas-de-vida', element: <SinConstruir seccion="Hojas de vida" /> },
      { path: 'comunidad', element: <SinConstruir seccion="Comunidad" /> },
      { path: 'perfil', element: <SinConstruir seccion="Perfil" /> },
      { path: '*', element: <NoEncontrada /> },
    ],
  },
];
