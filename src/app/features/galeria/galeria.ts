import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { PiezasService } from '../../data/piezas.service';
import { CATEGORIAS, Categoria, TipoImpresion } from '../../models/pieza';
import { TarjetaPieza } from '../../shared/tarjeta-pieza/tarjeta-pieza';

type Orden = 'recientes' | 'antiguas' | 'titulo';

@Component({
  selector: 'app-galeria',
  imports: [TarjetaPieza],
  templateUrl: './galeria.html',
  styleUrl: './galeria.scss',
})
export class Galeria {
  private readonly servicio = inject(PiezasService);

  /** `undefined` mientras carga. */
  protected readonly piezas = toSignal(this.servicio.listar());

  /** Llega de la URL: /galeria?categoria=art-toy (withComponentInputBinding). */
  readonly categoriaUrl = input<string | undefined>(undefined, { alias: 'categoria' });

  protected readonly categorias = CATEGORIAS;
  /** Tipos de impresión presentes en las piezas (el filtro solo se muestra si hay alguno). */
  protected readonly impresiones = computed<TipoImpresion[]>(() => {
    const usados = new Set((this.piezas() ?? []).map((p) => p.tecnica?.impresion));
    return (['resina', 'FDM', 'otra'] as TipoImpresion[]).filter((i) => usados.has(i));
  });

  protected readonly busqueda = signal('');
  protected readonly categoria = signal<Categoria | 'todas'>('todas');
  protected readonly impresion = signal<TipoImpresion | 'todas'>('todas');
  protected readonly orden = signal<Orden>('recientes');

  protected readonly filtradas = computed(() => {
    const lista = this.piezas() ?? [];
    const texto = normalizar(this.busqueda());
    const cat = this.categoria();
    const imp = this.impresion();

    const resultado = lista.filter((p) => {
      if (cat !== 'todas' && p.categoria !== cat) return false;
      if (imp !== 'todas' && p.tecnica?.impresion !== imp) return false;
      if (!texto) return true;
      const pajar = normalizar([p.titulo, p.descripcion, ...p.etiquetas].join(' '));
      return pajar.includes(texto);
    });

    switch (this.orden()) {
      case 'antiguas':
        return resultado.sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
      case 'titulo':
        return resultado.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
      default:
        return resultado.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
    }
  });

  protected readonly hayFiltros = computed(
    () => this.busqueda() !== '' || this.categoria() !== 'todas' || this.impresion() !== 'todas',
  );

  constructor() {
    effect(() => {
      const c = this.categoriaUrl();
      if (c && CATEGORIAS.some((x) => x.valor === c)) this.categoria.set(c as Categoria);
    });
  }

  protected limpiar(): void {
    this.busqueda.set('');
    this.categoria.set('todas');
    this.impresion.set('todas');
  }

  protected valor(e: Event): string {
    return (e.target as HTMLInputElement | HTMLSelectElement).value;
  }
}

/** Minúsculas y sin acentos, para buscar "búho" escribiendo "buho". */
function normalizar(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
