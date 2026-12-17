import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
})
export class Contacto {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly estado = signal<'inicial' | 'enviando' | 'ok' | 'error'>('inicial');
  protected readonly modoDemo = !environment.contactoEndpoint;

  protected readonly tipos = ['Encargo de figura personalizada', 'Consulta sobre una pieza', 'Colaboración'];

  protected readonly form = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    tipo: [this.tipos[0], Validators.required],
    mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    web: [''], // señuelo anti-spam: debe quedar vacío
  });

  /** Llega de /contacto?pieza=... gracias a withComponentInputBinding(). */
  readonly pieza = input<string>();

  constructor() {
    // Si venimos de una pieza, precargamos el mensaje (sin pisar lo que el usuario ya haya escrito).
    effect(() => {
      const titulo = this.pieza()?.trim();
      if (!titulo) return;
      untracked(() => {
        const ctrl = this.form.controls.mensaje;
        if (ctrl.value.trim() === '') {
          ctrl.setValue(`Hola, me gustaría encargar una figura parecida a «${titulo}». `);
        }
      });
    });
  }

  protected invalido(campo: 'nombre' | 'email' | 'mensaje'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  protected async enviar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { web, ...datos } = this.form.getRawValue();
    if (web) { // un bot rellenó el señuelo: fingimos éxito sin guardar nada
      this.estado.set('ok');
      return;
    }

    this.estado.set('enviando');
    try {
      if (!environment.contactoEndpoint) {
        await new Promise((r) => setTimeout(r, 600)); // demo: no se envía a ningún sitio
      } else {
        const resp = await fetch(environment.contactoEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datos),
        });
        if (!resp.ok) throw new Error(`Respuesta ${resp.status}`);
      }
      this.form.reset({ tipo: this.tipos[0] });
      this.estado.set('ok');
    } catch (err) {
      console.error('No se pudo enviar el mensaje', err);
      this.estado.set('error');
    }
  }
}