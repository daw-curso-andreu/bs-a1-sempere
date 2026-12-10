import { Component } from '@angular/core';

interface Pregunta {
  pregunta: string;
  respuesta: string;
}

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.html',
})
export class Faq {
  protected readonly preguntas: Pregunta[] = [
    { pregunta: '¿Cómo me hago socio del club?', respuesta: 'Puedes apuntarte en la secretaría del club en horario de atención o escribiéndonos por correo. Solo necesitas tu DNI y rellenar la ficha de inscripción.' },
    { pregunta: '¿Puedo probar una actividad antes de apuntarme?', respuesta: 'Sí, la primera clase de cada actividad es gratuita. Solo tienes que avisar con un día de antelación en secretaría.' },
    { pregunta: '¿Hay descuentos para familias o menores?', respuesta: 'Aplicamos un descuento a partir del segundo miembro de la misma familia y precios reducidos para menores de 16 años.' },
    { pregunta: '¿Qué ropa y material necesito?', respuesta: 'Ropa deportiva cómoda y una toalla. El club presta el material específico (raquetas, balones o bicicletas) durante las clases.' },
    { pregunta: '¿Puedo darme de baja cuando quiera?', respuesta: 'Sí, la baja se solicita en secretaría con una semana de antelación y no tiene penalización.' },
  ];
}
