import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, query, where } from '@angular/fire/firestore';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';

import { environment } from '../../environments/environment';
import { Pieza } from '../models/pieza';
import { PIEZAS_LOCALES } from './piezas-locales';

@Injectable({ providedIn: 'root' })
export class PiezasService {
  private readonly firestore = inject(Firestore);

  /** Todas las piezas publicadas, de la más reciente a la más antigua. */
  private readonly piezas$: Observable<Pieza[]> = this.crearFuente().pipe(
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  listar(): Observable<Pieza[]> {
    return this.piezas$;
  }

  /** Devuelve la pieza, o `null` si no existe. */
  porSlug(slug: string): Observable<Pieza | null> {
    return this.piezas$.pipe(map((lista) => lista.find((p) => p.slug === slug) ?? null));
  }

  private crearFuente(): Observable<Pieza[]> {
    if (environment.usarDatosDeEjemplo) {
      return of(PIEZAS_LOCALES.filter((p) => p.publicada).sort(porFechaDesc));
    }
    // Solo filtramos por `publicada`; ordenamos en el cliente para no necesitar un índice compuesto.
    const consulta = query(collection(this.firestore, 'piezas'), where('publicada', '==', true));
    return collectionData(consulta, { idField: 'id' }).pipe(
      map((docs) => docs.map((d) => aPieza(d as Record<string, unknown>)).sort(porFechaDesc)),
      catchError((err) => {
        console.error('No se pudieron cargar las piezas', err);
        return of([] as Pieza[]);
      }),
    );
  }
}

function porFechaDesc(a: Pieza, b: Pieza): number {
  return b.fecha.getTime() - a.fecha.getTime();
}

/** Convierte un documento de Firestore (con Timestamp) en una `Pieza`. */
function aPieza(d: Record<string, unknown>): Pieza {
  const f = d['fecha'] as { toDate?: () => Date } | Date | string | undefined;
  const fecha =
    f && typeof (f as { toDate?: () => Date }).toDate === 'function'
      ? (f as { toDate: () => Date }).toDate()
      : new Date((f as Date | string | undefined) ?? Date.now());
  return { ...(d as unknown as Pieza), fecha };
}
