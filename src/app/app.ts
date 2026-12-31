import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule }  from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  imports: [RouterOutlet, FormsModule, MatButtonModule, MatChipsModule],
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
  // Ejercicio 3 - Paso 2: acumula caracteres imprimibles (longitud 1) en textoAcumulado
  // Ejercicio 5 - Paso 2: detecta la secuencia "QWERTY" (sin distinguir mayúsculas) para mostrar el vídeo
  alPresionarTecla(event: KeyboardEvent): void {
    this.teclaActiva = event.key === ' ' ? 'Espacio' : event.key;

    if (event.key.length === 1) {
      this.textoAcumulado += event.key;

      this.secuenciaTeclas = (this.secuenciaTeclas + event.key).slice(-6);
      if (this.secuenciaTeclas.toUpperCase() === 'QWERTY') {
        this.mostrarVideo = true;
      }
    }
  }

  // Ejercicio 2 - Paso 3: limpia la tecla activa al soltar para ocultarla de la pantalla
  alSoltarTecla(): void {
    this.teclaActiva = null;
  }

  // Ejercicio 3 - Paso 1: acumula todos los caracteres pulsados en una cadena
  textoAcumulado: string = '';

  // Ejercicio 4 - Paso 1: contador de clics sobre el botón
  clicsContador: number = 0;

  // Ejercicio 4 - Paso 2: suma 1 al contador al clicar el botón
  incrementarClics(): void {
    this.clicsContador++;
  }

  // Ejercicio 4 - Paso 3: reinicia el contador a 0
  reiniciarClics(): void {
    this.clicsContador = 0;
  }

  // Ejercicio 5 - Paso 1: guarda las últimas teclas y controla si se muestra el vídeo
  secuenciaTeclas: string = '';
  mostrarVideo: boolean = false;

  // Ejercicio 6 - Paso 1: campos del formulario y envío por consola
  campo1: string = '';
  campo2: string = '';

  enviarFormulario(): void {
    const resultado = `${this.campo1} ${this.campo2}`;
    console.log(resultado);
  }

  // Ejercicio 7 - Paso 2: estado y métodos para los dos eventos nuevos con Angular Material
  estadoMaterial: string = 'Sin interacción todavía';

  alDobleClicMaterial(): void {
    this.estadoMaterial = 'Evento dblclick activado';
    console.log(this.estadoMaterial);
  }

  alEntrarRatonMaterial(): void {
    this.estadoMaterial = 'Evento mouseenter activado';
    console.log(this.estadoMaterial);
  }

  // Ejercicio 8 - Paso 1: calculadora y nombre del elemento bajo el cursor
  num1: number | null = 0;
  num2: number | null = 0;
  elementoCalculadoraActivo: string = 'Ningún elemento seleccionado';

  mostrarElementoCalculadora(nombre: string): void {
    this.elementoCalculadoraActivo = nombre;
  }

  private obtenerValoresCalculadora(): { a: number; b: number } {
    return {
      a: Number(this.num1 ?? 0),
      b: Number(this.num2 ?? 0),
    };
  }

  get resultadoSuma(): number {
    const { a, b } = this.obtenerValoresCalculadora();
    return a + b;
  }

  get resultadoResta(): number {
    const { a, b } = this.obtenerValoresCalculadora();
    return a - b;
  }

  get resultadoMultiplicacion(): number {
    const { a, b } = this.obtenerValoresCalculadora();
    return a * b;
  }

  get resultadoDivision(): string | number {
    const { a, b } = this.obtenerValoresCalculadora();
    if (b === 0) {
      return 'No se puede dividir entre 0';
    }
    return a / b;
  }

  // Ejercicio 9 - Paso 3 (modificado del Ejercicio 8): ángulo acumulado para rotar la imagen al hacer clic en divPrincipal.
  anguloRotacion = 0;

  alternarRotacionImagen(): void {
    this.anguloRotacion += 360;
  }

  // Ejercicio 9 - Paso 4 (modificado del Ejercicio 8): registra la operación pulsada y deja propagar el clic a #divPrincipal.
  operacionSeleccionada: string = 'Ninguna';

  seleccionarOperacion(operacion: string): void {
    this.operacionSeleccionada = operacion;
    this.mostrarElementoCalculadora(operacion);
  }
}
