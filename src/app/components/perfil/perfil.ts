import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  nombre = 'Cristian Timofte Sánchez';
  iniciales = 'CT';
  rol = 'Estudiante de Desarrollo de Aplicaciones Web';
  bio = 'Me apasiona crear interfaces limpias y accesibles con Angular, Vue, React, Bootstrap y Tailwind.';
  ubicacion = 'Valencia, España';
  disponible = true;
}