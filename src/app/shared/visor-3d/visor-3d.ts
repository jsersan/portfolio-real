import { CUSTOM_ELEMENTS_SCHEMA, Component, input } from '@angular/core';

@Component({
  selector: 'app-visor-3d',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <model-viewer
      [src]="src()"
      [alt]="alt()"
      camera-controls
      auto-rotate
      touch-action="pan-y"
      shadow-intensity="1"
      environment-image="neutral"
      exposure="1.1"
    ></model-viewer>
    <p class="ayuda">Arrastra para girar · rueda o pellizco para acercar</p>
  `,
  styles: `
    :host { display: block; }
    model-viewer {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 1;
      background: var(--fondo-suave);
      border-radius: var(--radio);
      --poster-color: transparent;
    }
    .ayuda { margin: 0.4rem 0 0; font-size: 0.8rem; color: var(--texto-suave); text-align: center; }
  `,
})
export class Visor3d {
  readonly src = input.required<string>();
  readonly alt = input<string>('Modelo 3D');

  constructor() {
    // Se descarga solo cuando hay un modelo que mostrar (el chunk es grande).
    void import('@google/model-viewer');
  }
}
