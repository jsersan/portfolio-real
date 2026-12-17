import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Pieza, etiquetaCategoria } from '../../models/pieza';

@Component({
  selector: 'app-tarjeta-pieza',
  imports: [RouterLink],
  templateUrl: './tarjeta-pieza.html',
  styleUrl: './tarjeta-pieza.scss',
})
export class TarjetaPieza {
  readonly pieza = input.required<Pieza>();
  protected readonly etiquetaCategoria = etiquetaCategoria;
}
