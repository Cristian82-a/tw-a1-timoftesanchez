# Cristian Timofte · TW-A1

Página personal tipo **"link in bio"** con **modo oscuro**, hecha con **Angular** y **Tailwind CSS v4**. Ejercicio TW-A1 (Tailwind + Angular, nivel fácil) de la Tarea 1 de Diseño de Interfaces Web (DIW), 2.º DAW, IES L'Estació.

## Descripción

La página reúne en un solo lugar:
- Un **perfil** con avatar, nombre, rol, presentación y ubicación.
- Una **lista de enlaces** a mi GitHub, a los proyectos de la tarea, a LinkedIn y a mi correo. El primero aparece destacado.
- Un **pie de página** con iconos de redes sociales.
- Un **botón de modo claro/oscuro** que recuerda la elección del usuario.

El diseño es responsive (mobile-first) y está hecho solo con clases de utilidad de Tailwind.

## Tecnologías

- Angular 22 (componentes standalone, señales y control flow `@for` / `@if`)
- Tailwind CSS v4 (configurado por Angular CLI con `@tailwindcss/postcss`)
- TypeScript
- Node.js, npm y Angular CLI

## Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Cristian82-a/tw-a1-timoftesanchez.git
   ```
2. Entra en la carpeta:
   ```bash
   cd tw-a1-timoftesanchez
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Arranca el servidor de desarrollo:
   ```bash
   npm start
   ```
   (Si tienes Angular CLI instalado de forma global, también puedes usar `ng serve`).
5. Abre en el navegador `http://localhost:4200`.

## Integración de Tailwind

Al crear el proyecto con `ng new` elegí **Tailwind CSS** como sistema de estilos, y Angular CLI lo configuró automáticamente:
- Instaló `tailwindcss` y `@tailwindcss/postcss`.
- Creó el archivo `.postcssrc.json`, que conecta Tailwind con el compilador.
- Añadió `@import "tailwindcss";` en `src/styles.css`.

Para controlar el modo oscuro con un botón, añadí en `styles.css`:
```css
@custom-variant dark (&:where(.dark, .dark *));
```
Así, las clases `dark:` se aplican cuando la etiqueta `<html>` tiene la clase `dark`.

## Estructura de componentes

```
src/app/
├── app.ts / app.html           → Componente raíz y contenedor principal (max-w-md mx-auto)
└── components/
    ├── boton-tema/             → Botón de modo claro/oscuro
    ├── perfil/                 → Avatar, nombre, rol, presentación y ubicación
    ├── enlaces/                → Lista de enlaces (componente padre)
    ├── tarjeta-enlace/         → Botón de un enlace (componente hijo)
    └── pie/                    → Redes sociales y créditos
```

| Componente | Conceptos de Angular | Clases de Tailwind destacadas |
|---|---|---|
| BotonTema | `signal()`, `effect()`, `localStorage`, `(click)`, `@if / @else`, `[attr.aria-label]` | `fixed`, `rounded-full`, `hover:scale-110`, `dark:` |
| Perfil | interpolación `{{ }}`, `@if` | `bg-gradient-to-br`, `ring-4`, `absolute`, `sm:` |
| Enlaces | `@for`, paso de datos con `[enlace]` | `flex-col`, `gap-3` |
| TarjetaEnlace | `input.required()`, interfaz TypeScript, `[class]`, `[href]` | `group`, `group-hover:`, `hover:-translate-y-0.5`, `focus-visible:` |
| Pie | `@for`, `[attr.aria-label]`, `[title]` | `rounded-full`, `hover:-translate-y-1`, `dark:` |

## Modo oscuro

- El tema se guarda en una señal (`signal`). Su valor inicial se lee de `localStorage` o, si es la primera visita, de la preferencia del sistema (`prefers-color-scheme`).
- Con `effect()`, cada vez que cambia la señal se añade o quita la clase `dark` en `<html>` y se guarda la elección en `localStorage`.
- Todos los colores tienen su pareja para el modo oscuro (por ejemplo, `bg-white dark:bg-slate-900`), con `transition-colors` para que el cambio sea suave.

## Accesibilidad

- Los enlaces están dentro de un `<nav>` con `aria-label`.
- Los iconos sin texto llevan `aria-label`, y el botón de tema cambia su etiqueta según el modo.
- Al navegar con el teclado, los enlaces se marcan con `focus-visible:ring-4`.
- Los enlaces externos usan `target="_blank"` con `rel="noopener noreferrer"`.

## Uso de inteligencia artificial

En este proyecto he usado **Claude (Anthropic)** como asistente para:
- Planificar la estructura de componentes.
- Generar y revisar parte del código de Angular y de las clases de Tailwind.
- Resolver errores durante el desarrollo.
- Redactar este README y la memoria.

He revisado, probado y entendido todo el código antes de incluirlo en el proyecto.

## Autor

**Cristian Timofte Sánchez** · critimsan@alu.edu.gva.es · [GitHub](https://github.com/Cristian82-a)

> Las redes sociales del pie y el enlace de LinkedIn apuntan a las páginas principales de cada servicio, porque es un proyecto académico.