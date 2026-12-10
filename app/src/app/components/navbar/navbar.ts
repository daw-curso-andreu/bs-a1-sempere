import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly actividades = [
    { nombre: 'Natación', href: '#actividad-natacion' },
    { nombre: 'Pádel', href: '#actividad-padel' },
    { nombre: 'Fútbol sala', href: '#actividad-futbol-sala' },
    { nombre: 'Yoga', href: '#actividad-yoga' },
    { nombre: 'Baloncesto', href: '#actividad-baloncesto' },
    { nombre: 'Spinning', href: '#actividad-spinning' },
  ];

  protected readonly enlaces = [
    { nombre: 'Horarios', href: '#horarios' },
    { nombre: 'Equipo', href: '#equipo' },
    { nombre: 'FAQ', href: '#faq' },
    { nombre: 'Contacto', href: '#contacto' },
  ];
}
