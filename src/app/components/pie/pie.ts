import { Component } from '@angular/core';

@Component({
  selector: 'app-pie',
  templateUrl: './pie.html',
  styleUrl: './pie.css',
})
export class Pie {
  anio = new Date().getFullYear();

  redes = [
    { nombre: 'Instagram', icono: '📸', url: 'https://www.instagram.com' },
    { nombre: 'X', icono: '✖️', url: 'https://x.com' },
    { nombre: 'YouTube', icono: '▶️', url: 'https://www.youtube.com' },
    { nombre: 'Discord', icono: '💬', url: 'https://discord.com' },
  ];
}