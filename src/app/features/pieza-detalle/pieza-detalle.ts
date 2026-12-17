import { Component, HostListener, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';

import { PiezasService } from '../../data/piezas.service';
import { ETIQUETA_TIPO_IMAGEN, etiquetaCategoria } from '../../models/pieza';
import { TarjetaPieza } from '../../shared/tarjeta-pieza/tarjeta-pieza';
import { Visor3d } from '../../shared/visor-3d/visor-3d';

@Component({
  selector: 'app-pieza-detalle',
  imports: [RouterLink, TarjetaPieza, Visor3d],
  templateUrl: './pieza-detalle.html',
  styleUrl: './pieza-detalle.scss',
})
export class PiezaDetalle {
  private readonly servicio = inject(PiezasService);
  private readonly titulo = inject(Title);

  /** Llega de la ruta /pieza/:slug gracias a withComponentInputBinding(). */
  readonly slug = input<string>();

  /** `undefined` = cargando · `null` = no existe. */
  protected readonly pieza = toSignal(
    toObservable(this.slug).pipe(switchMap((s) => this.servicio.porSlug(s ?? ''))),
  );
  private readonly todas = toSignal(this.servicio.listar(), { initialValue: [] });

  protected readonly seleccion = signal(0);
  protected readonly vista = signal<'fotos' | '3d'>('fotos');
  protected readonly ampliada = signal(false);

  protected readonly etiquetaCategoria = etiquetaCategoria;
  protected readonly etiquetaTipo = (t: keyof typeof ETIQUETA_TIPO_IMAGEN) => ETIQUETA_TIPO_IMAGEN[t];

  protected readonly imagenActiva = computed(() => {
    const p = this.pieza();
    return p ? (p.imagenes[this.seleccion()] ?? p.imagenes[0]) : undefined;
  });

  protected readonly ficha = computed(() => {
    const t = this.pieza()?.tecnica;
    if (!t) return [];
    const filas: [string, string | undefined][] = [
      ['Software', t.software?.join(', ')],
      ['Impresión', t.impresion],
      ['Impresora', t.impresora],
      ['Material', t.material],
      ['Altura', t.alturaMm != null ? `${t.alturaMm} mm` : undefined],
      ['Altura de capa', t.alturaCapaMm != null ? `${t.alturaCapaMm} mm` : undefined],
      ['Tiempo de impresión', t.horasImpresion != null ? `${t.horasImpresion} h` : undefined],
      ['Postproceso', t.postproceso],
    ];
    return filas.filter((f): f is [string, string] => !!f[1]);
  });

  protected readonly relacionadas = computed(() => {
    const p = this.pieza();
    if (!p) return [];
    const otras = this.todas().filter((x) => x.id !== p.id);
    const mismas = otras.filter((x) => x.categoria === p.categoria);
    return [...mismas, ...otras.filter((x) => x.categoria !== p.categoria)].slice(0, 3);
  });

  constructor() {
    // Al cambiar de pieza se reinicia la vista (no al recibir actualizaciones de Firestore).
    effect(() => {
      this.slug();
      untracked(() => {
        this.seleccion.set(0);
        this.vista.set('fotos');
        this.ampliada.set(false);
      });
    });

    effect(() => {
      const p = this.pieza();
      if (p) this.titulo.setTitle(`${p.titulo} · Portfolio de figuras`);
    });
  }

  protected elegir(i: number): void {
    this.seleccion.set(i);
    this.vista.set('fotos');
  }

  @HostListener('document:keydown.escape')
  protected cerrar(): void {
    this.ampliada.set(false);
  }
}
