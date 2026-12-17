import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Paso {
  titulo: string;
  texto: string;
  imagen: string;
  alt: string;
}

@Component({
  selector: 'app-proceso',
  imports: [RouterLink],
  templateUrl: './proceso.html',
  styleUrl: './proceso.scss',
})
export class Proceso {
  protected readonly pasos: Paso[] = [
    {
      titulo: 'Concepto y esculpido en Blender',
      texto: 'Empiezo con referencias y bocetos y bloqueo las formas grandes. Después esculpo los detalles en modo Sculpt hasta que la silueta funciona desde todos los ángulos.',
      imagen: 'img/bolt-proceso.svg',
      alt: 'Malla de un robot en vista wireframe',
    },
    {
      titulo: 'Preparación del modelo',
      texto: 'Reviso que la malla sea estanca, ajusto el grosor de las zonas finas y divido la figura en piezas cuando conviene (brazos, accesorios, base).',
      imagen: 'img/zorro-proceso.svg',
      alt: 'Malla facetada de un zorro',
    },
    {
      titulo: 'Slicing e impresión',
      texto: 'Elijo la orientación y los soportes, y el tipo de impresión según la pieza: resina para el detalle fino, FDM para piezas grandes o con estética de capas.',
      imagen: 'img/figuras/numeros-piezas.jpg',
      alt: 'Fichas de colores ya impresas, sueltas sobre una mesa',
    },
    {
      titulo: 'Postproceso',
      texto: 'Retiro soportes, lavo y curo las piezas de resina, lijo, relleno juntas y aplico imprimación para preparar la superficie.',
      imagen: 'img/figuras/cubo-dinos-estrellas.jpg',
      alt: 'Piezas impresas ya limpias y con el acabado de superficie',
    },
    {
      titulo: 'Pintura y acabado',
      texto: 'Pinto con acrílicos y veladuras, añado detalles y protejo la pieza con un barniz del acabado que pida cada figura.',
      imagen: 'img/figuras/hada-calabaza.jpg',
      alt: 'Figura terminada y pintada: hada sentada sobre una calabaza',
    },
  ];
}
