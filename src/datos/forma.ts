// Revisa que lo guardado en el navegador tenga la forma de "Datos" antes de usarlo.
import type { Datos, Estado } from '../reglas/postulacion';

const ESTADOS: Record<Estado, true> = { enviada: true, revision: true, entrevista: true, oferta: true, cerrada: true };

type Objeto = Record<string, unknown>;

const esObjeto = (v: unknown): v is Objeto => typeof v === 'object' && v !== null && !Array.isArray(v);
const esTexto = (v: unknown): v is string => typeof v === 'string';
const falta = (v: unknown, es: (v: unknown) => boolean) => v === undefined || es(v);
const esLista = (v: unknown, es: (elemento: Objeto) => boolean) =>
  Array.isArray(v) && v.every((elemento) => esObjeto(elemento) && es(elemento));

function esDia(v: unknown): boolean {
  if (!esObjeto(v)) return false;
  // Con topes: un número desmedido daría una fecha que no existe.
  if (v.tipo === 'hace') return Number.isInteger(v.dias) && Math.abs(v.dias as number) < 100_000;
  if (v.tipo === 'habil') return Number.isInteger(v.orden) && (v.orden as number) > 0 && (v.orden as number) < 1000;
  return v.tipo === 'fijo' && esTexto(v.fecha) && /^\d{4}-\d{2}-\d{2}$/.test(v.fecha);
}

const esProxima = (v: unknown) =>
  esObjeto(v) && esDia(v.dia) && esTexto(v.accion) && falta(v.hora, (h) => esTexto(h) && /^\d{1,2}:\d{2}$/.test(h));

const esCriterios = (v: unknown) =>
  esObjeto(v) && ['nit', 'correoDeEmpresa', 'sinCobros', 'salarioYFunciones'].every((c) => typeof v[c] === 'boolean');

export function tieneForma(v: unknown, version: number): v is Datos {
  if (!esObjeto(v) || v.version !== version) return false;
  if (!esObjeto(v.perfil) || !esTexto(v.perfil.nombre)) return false;
  if (!esLista(v.hojas, (h) => esTexto(h.id) && esTexto(h.nombre))) return false;
  if (!esLista(v.ofertas, (o) => esTexto(o.id) && esCriterios(o.criterios))) return false;

  const hojas = new Set((v.hojas as Objeto[]).map((h) => h.id));
  return esLista(
    v.postulaciones,
    (p) =>
      ['id', 'cargo', 'empresa', 'plataforma', 'hojaId'].every((campo) => esTexto(p[campo])) &&
      hojas.has(p.hojaId) &&
      esTexto(p.estado) &&
      Object.hasOwn(ESTADOS, p.estado) &&
      esDia(p.enviada) &&
      falta(p.proxima, esProxima) &&
      falta(p.motivo, esTexto) &&
      falta(p.nota, esTexto) &&
      falta(p.ofertaId, esTexto),
  );
}
