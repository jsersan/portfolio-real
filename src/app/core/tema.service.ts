import { Injectable, signal } from '@angular/core';

export type Tema = 'claro' | 'oscuro';

const CLAVE = 'portfolio-tema';

@Injectable({ providedIn: 'root' })
export class TemaService {
  /** Tema activo. true = oscuro. */
  readonly oscuro = signal<boolean>(this.temaInicial() === 'oscuro');

  constructor() {
    this.aplicar();
  }

  alternar(): void {
    this.establecer(this.oscuro() ? 'claro' : 'oscuro');
  }

  establecer(tema: Tema): void {
    this.oscuro.set(tema === 'oscuro');
    try {
      localStorage.setItem(CLAVE, tema);
    } catch {
      /* almacenamiento no disponible: el tema solo dura la sesión */
    }
    this.aplicar();
  }

  private aplicar(): void {
    const tema: Tema = this.oscuro() ? 'oscuro' : 'claro';
    const raiz = document.documentElement;
    raiz.setAttribute('data-tema', tema);
    raiz.style.colorScheme = this.oscuro() ? 'dark' : 'light';
  }

  /** Preferencia guardada; si no hay, la del sistema operativo. */
  private temaInicial(): Tema {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === 'claro' || guardado === 'oscuro') return guardado;
    } catch {
      /* ignorar */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
  }
}
