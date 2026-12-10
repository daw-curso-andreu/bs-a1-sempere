import { Component } from '@angular/core';

@Component({
  selector: 'app-pie-de-pagina',
  imports: [],
  templateUrl: './pie-de-pagina.html',
})
export class PieDePagina {
  protected readonly anio = new Date().getFullYear();

  protected readonly contacto = {
    direccion: 'Avenida del Deporte, 25, 46001 Valencia',
    telefono: '960 00 00 00',
    email: 'info@clublospinos.example',
    atencion: 'Lunes a viernes de 9:00 a 21:00',
  };
}
