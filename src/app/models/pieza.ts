export type Categoria = 'escultura' | 'art-toy' | 'miniatura' | 'personalizada' | 'hogar' | 'educativo';
export type TipoImagen = 'render' | 'foto' | 'proceso' | 'antes' | 'despues' | 'detalle';
export type TipoImpresion = 'resina' | 'FDM' | 'otra';

export interface ImagenPieza {
  url: string;
  tipo: TipoImagen;
  alt: string;
}

export interface TecnicaPieza {
  software?: string[];
  impresion?: TipoImpresion;
  impresora?: string;
  material?: string;
  alturaMm?: number;
  alturaCapaMm?: number;
  horasImpresion?: number;
  postproceso?: string;
}

export interface Pieza {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  etiquetas: string[];
  destacada: boolean;
  publicada: boolean;
  fecha: Date;
  portadaUrl: string;
  imagenes: ImagenPieza[];
  modeloGlbUrl?: string;
  /** Opcional: si no se rellena, la ficha técnica no se muestra. */
  tecnica?: TecnicaPieza;
}

export const CATEGORIAS: { valor: Categoria; etiqueta: string; descripcion: string }[] = [
  { valor: 'escultura', etiqueta: 'Esculturas', descripcion: 'Piezas expresivas, de exposición.' },
  { valor: 'art-toy', etiqueta: 'Art toys', descripcion: 'Personajes coleccionables con carácter.' },
  { valor: 'miniatura', etiqueta: 'Miniaturas', descripcion: 'Pequeño formato, mucho detalle.' },
  { valor: 'personalizada', etiqueta: 'Personalizadas', descripcion: 'Encargos hechos a medida.' },
  { valor: 'hogar', etiqueta: 'Hogar y decoración', descripcion: 'Objetos útiles y decorativos para casa.' },
  { valor: 'educativo', etiqueta: 'Juegos educativos', descripcion: 'Piezas para aprender jugando.' },
];

export function etiquetaCategoria(c: Categoria): string {
  return CATEGORIAS.find((x) => x.valor === c)?.etiqueta ?? c;
}

export const ETIQUETA_TIPO_IMAGEN: Record<TipoImagen, string> = {
  render: 'Render',
  foto: 'Foto real',
  proceso: 'Proceso',
  antes: 'Antes',
  despues: 'Después',
  detalle: 'Detalle',
};
