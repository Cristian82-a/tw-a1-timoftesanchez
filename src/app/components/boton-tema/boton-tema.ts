import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-boton-tema',
  templateUrl: './boton-tema.html',
  styleUrl: './boton-tema.css',
})
export class BotonTema {
  oscuro = signal(this.temaInicial());

  constructor() {
    effect(() => {
      const activo = this.oscuro();
      document.documentElement.classList.toggle('dark', activo);
      localStorage.setItem('tema', activo ? 'oscuro' : 'claro');
    });
  }

  cambiarTema() {
    this.oscuro.update((valor) => !valor);
  }

  private temaInicial(): boolean {
    const guardado = localStorage.getItem('tema');
    if (guardado) {
      return guardado === 'oscuro';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}