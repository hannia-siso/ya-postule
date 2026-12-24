import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './estilos/tokens.css';
import './estilos/base.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { rutas } from './rutas';

const router = createBrowserRouter(rutas, { basename: import.meta.env.BASE_URL.replace(/\/$/, '') });

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
