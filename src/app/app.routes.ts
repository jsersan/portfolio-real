import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Portfolio de figuras',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'galeria',
    title: 'Galería · Portfolio de figuras',
    loadComponent: () => import('./features/galeria/galeria').then((m) => m.Galeria),
  },
  {
    // El título lo pone el propio componente cuando carga la pieza.
    path: 'pieza/:slug',
    loadComponent: () =>
      import('./features/pieza-detalle/pieza-detalle').then((m) => m.PiezaDetalle),
  },
  {
    path: 'proceso',
    title: 'Proceso · Portfolio de figuras',
    loadComponent: () => import('./features/proceso/proceso').then((m) => m.Proceso),
  },
  {
    path: 'contacto',
    title: 'Contacto · Portfolio de figuras',
    loadComponent: () => import('./features/contacto/contacto').then((m) => m.Contacto),
  },
  { path: '**', redirectTo: '' },
];
