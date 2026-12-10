import { Component } from '@angular/core';

interface Monitor {
  nombre: string;
  especialidad: string;
  foto: string;
}

@Component({
  selector: 'app-monitores',
  imports: [],
  templateUrl: './monitores.html',
})
export class Monitores {
  protected readonly monitores: Monitor[] = [
    { nombre: 'Laura Martínez', especialidad: 'Natación y aquagym', foto: 'monitores/laura.svg' },
    { nombre: 'Carlos Ruiz', especialidad: 'Fútbol sala y baloncesto', foto: 'monitores/carlos.svg' },
    { nombre: 'Marta Soler', especialidad: 'Yoga y pilates', foto: 'monitores/marta.svg' },
    { nombre: 'Javier Pons', especialidad: 'Pádel y spinning', foto: 'monitores/javier.svg' },
  ];
}
