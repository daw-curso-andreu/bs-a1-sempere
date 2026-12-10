import { Component } from '@angular/core';
import { Actividad, ActividadCard } from '../actividad-card/actividad-card';

@Component({
  selector: 'app-actividades',
  imports: [ActividadCard],
  templateUrl: './actividades.html',
})
export class Actividades {
  protected readonly actividades: Actividad[] = [
    { slug: 'natacion', nombre: 'Natación', descripcion: 'Cursos para todos los niveles en nuestra piscina climatizada.', icono: '🏊', edades: 'Desde 4 años', cuota: 35 },
    { slug: 'padel', nombre: 'Pádel', descripcion: 'Pistas cubiertas, clases particulares y ligas internas.', icono: '🎾', edades: 'Desde 12 años', cuota: 40 },
    { slug: 'futbol-sala', nombre: 'Fútbol sala', descripcion: 'Escuela deportiva y equipos federados por categorías.', icono: '⚽', edades: 'Desde 6 años', cuota: 25 },
    { slug: 'yoga', nombre: 'Yoga', descripcion: 'Sesiones para mejorar la flexibilidad y reducir el estrés.', icono: '🧘', edades: 'Adultos', cuota: 30 },
    { slug: 'baloncesto', nombre: 'Baloncesto', descripcion: 'Entrenamientos y partidos de competición local.', icono: '🏀', edades: 'Desde 8 años', cuota: 25 },
    { slug: 'spinning', nombre: 'Spinning', descripcion: 'Clases dirigidas de ciclismo indoor con música.', icono: '🚴', edades: 'Adultos', cuota: 32.5 },
  ];
}
