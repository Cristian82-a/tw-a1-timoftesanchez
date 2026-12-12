import { Component } from '@angular/core';
import { BotonTema } from './components/boton-tema/boton-tema';
import { Perfil } from './components/perfil/perfil';
import { Enlaces } from './components/enlaces/enlaces';
import { Pie } from './components/pie/pie';

@Component({
  selector: 'app-root',
  imports: [BotonTema, Perfil, Enlaces, Pie],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}