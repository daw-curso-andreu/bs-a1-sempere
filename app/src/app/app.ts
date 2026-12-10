import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Cabecera } from './components/cabecera/cabecera';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';
import { PieDePagina } from './components/pie-de-pagina/pie-de-pagina';

@Component({
  selector: 'app-root',
  imports: [Navbar, Cabecera, Actividades, Horarios, Monitores, PieDePagina],
  templateUrl: './app.html',
})
export class App {}
