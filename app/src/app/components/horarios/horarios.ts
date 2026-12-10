import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

interface Franja {
  hora: string;
  // Una actividad por día, de lunes a viernes ('' si no hay clase)
  clases: string[];
}

@Component({
  selector: 'app-horarios',
  imports: [UpperCasePipe],
  templateUrl: './horarios.html',
})
export class Horarios {
  protected readonly dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

  protected readonly franjas: Franja[] = [
    { hora: '09:00 - 10:00', clases: ['Yoga', 'Natación', 'Yoga', 'Natación', 'Spinning'] },
    { hora: '10:00 - 11:00', clases: ['Natación', '', 'Natación', '', 'Pádel'] },
    { hora: '17:00 - 18:00', clases: ['Fútbol sala', 'Baloncesto', 'Fútbol sala', 'Baloncesto', ''] },
    { hora: '18:00 - 19:00', clases: ['Spinning', 'Pádel', 'Spinning', 'Pádel', 'Fútbol sala'] },
    { hora: '19:00 - 20:00', clases: ['Pádel', 'Yoga', 'Pádel', 'Yoga', 'Baloncesto'] },
    { hora: '20:00 - 21:00', clases: ['', 'Spinning', '', 'Natación', ''] },
  ];
}
