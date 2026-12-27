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


  // Ejercicio 2 - Paso 1: guarda la tecla pulsada o null si no hay ninguna
  teclaActiva: string | null = null;

  // Ejercicio 2 - Paso 2: guarda la tecla pulsada (decisión práctica: mostrar "Espacio" si es espacio)
  alPresionarTecla(event: KeyboardEvent): void {
    this.teclaActiva = event.key === ' ' ? 'Espacio' : event.key;
  }

  // Ejercicio 2 - Paso 3: limpia la tecla activa al soltar para ocultarla de la pantalla
  alSoltarTecla(): void {
    this.teclaActiva = null;
  }
}
