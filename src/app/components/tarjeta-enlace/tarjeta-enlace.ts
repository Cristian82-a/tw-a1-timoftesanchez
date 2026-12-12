import { Component, input } from '@angular/core';

export interface Enlace {
  icono: string;
  titulo: string;
  descripcion: string;
  url: string;
  destacado: boolean;
}

@Component({
  selector: 'app-tarjeta-enlace',
  templateUrl: './tarjeta-enlace.html',
  styleUrl: './tarjeta-enlace.css',
})
export class TarjetaEnlace {
  enlace = input.required<Enlace>();
}