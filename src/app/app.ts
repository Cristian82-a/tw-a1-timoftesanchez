import { Component } from '@angular/core';
import { BotonTema } from './components/boton-tema/boton-tema';
import { Perfil } from './components/perfil/perfil';

@Component({
  selector: 'app-root',
  imports: [BotonTema, Perfil],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}