import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { PiezasService } from '../../data/piezas.service';
import { CATEGORIAS } from '../../models/pieza';
import { TarjetaPieza } from '../../shared/tarjeta-pieza/tarjeta-pieza';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TarjetaPieza],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly servicio = inject(PiezasService);

  protected readonly piezas = toSignal(this.servicio.listar(), { initialValue: [] });

  protected readonly destacada = computed(() => {
    const lista = this.piezas();
    return lista.find((p) => p.destacada) ?? lista[0];
  });

  protected readonly recientes = computed(() =>
    this.piezas()
      .filter((p) => p !== this.destacada())
      .slice(0, 3),
  );

  protected readonly categorias = computed(() =>
    CATEGORIAS.map((c) => ({
      ...c,
      total: this.piezas().filter((p) => p.categoria === c.valor).length,
    })),
  );
}
