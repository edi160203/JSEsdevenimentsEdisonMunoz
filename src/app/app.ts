import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('JSEsdevenimentsEdisonMunoz');

  // Ejercicio 1 - Paso 1: color inicial de la pantalla (verde)
  colorFons: string = 'green';

  // Ejercicio 1 - Paso 2: cambia el color a azul al pulsar el ratón
  alPulsar(): void {
    this.colorFons = 'blue';
  }

  // Ejercicio 1 - Paso 3: cambia el color a naranja al soltar el ratón
  alSoltar(): void {
    this.colorFons = 'orange';
  }
}
