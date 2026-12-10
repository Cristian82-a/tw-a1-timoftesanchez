import { Component } from '@angular/core';
import { BotonTema } from './components/boton-tema/boton-tema';

@Component({
  selector: 'app-root',
  imports: [BotonTema],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}