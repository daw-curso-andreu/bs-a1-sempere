import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

export interface Actividad {
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  edades: string;
  cuota: number;
}

@Component({
  selector: 'app-actividad-card',
  imports: [CurrencyPipe, UpperCasePipe],
  templateUrl: './actividad-card.html',
  // Las clases de la rejilla van en el propio elemento para que sea hijo directo de .row
  host: {
    class: 'col-12 col-md-6 col-lg-4',
    '[id]': "'actividad-' + actividad().slug",
  },
})
export class ActividadCard {
  actividad = input.required<Actividad>();
}
