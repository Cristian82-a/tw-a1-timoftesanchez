import { Component } from '@angular/core';
import { TarjetaEnlace, Enlace } from '../tarjeta-enlace/tarjeta-enlace';

@Component({
  selector: 'app-enlaces',
  imports: [TarjetaEnlace],
  templateUrl: './enlaces.html',
  styleUrl: './enlaces.css',
})
export class Enlaces {
  enlaces: Enlace[] = [
    {
      icono: '💻',
      titulo: 'Mi GitHub',
      descripcion: 'Todos mis proyectos y repositorios',
      url: 'https://github.com/Cristian82-a',
      destacado: true,
    },
    {
      icono: '👤',
      titulo: 'Portfolio personal',
      descripcion: 'React + Bootstrap (BS-R1)',
      url: 'https://github.com/Cristian82-a/bs-r1-timoftesanchez',
      destacado: false,
    },
    {
      icono: '🎵',
      titulo: 'Festival Ondas del Sur',
      descripcion: 'Vue + Tailwind (TW-V1)',
      url: 'https://github.com/Cristian82-a/tw-v1-timoftesanchez',
      destacado: false,
    },
    {
      icono: '⚽',
      titulo: 'CD Sierra Azul',
      descripcion: 'Angular + Bootstrap (BS-A1)',
      url: 'https://github.com/Cristian82-a/bs-a1-timoftesanchez',
      destacado: false,
    },
    {
      icono: '💼',
      titulo: 'LinkedIn',
      descripcion: 'Mi perfil profesional',
      url: 'https://www.linkedin.com',
      destacado: false,
    },
    {
      icono: '✉️',
      titulo: 'Escríbeme',
      descripcion: 'critimsan@alu.edu.gva.es',
      url: 'mailto:critimsan@alu.edu.gva.es',
      destacado: false,
    },
  ];
}