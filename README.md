# bs-a1-sempere

Web informativa de un club deportivo hecha con **Angular 21** y **Bootstrap 5**. Ejercicio BS-A1 de la tarea 1 (nivel fácil) de Desarrollo de Interfaces.

Muestra una cabecera con imagen de fondo, las actividades del club, los horarios semanales, el equipo de monitores y los datos de contacto. Es responsive (móvil, tablet y escritorio).

## Requisitos previos

- Node.js en versión LTS (Angular 21 necesita Node 20.19, 22.12 o 24 como mínimo) y npm.
- Git.
- Angular CLI global (opcional). El proyecto incluye su propio CLI, así que `npm start` funciona sin instalarlo.

## Instalación y ejecución

El proyecto está dentro de la carpeta `app/`.

1. Clonar el repositorio y entrar en la carpeta del proyecto:

   ```bash
   git clone <url-del-repositorio>
   cd bs-a1-sempere/app
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Poner el proyecto en marcha en modo desarrollo:

   ```bash
   npm start
   ```

   (Si se tiene Angular CLI global también vale `ng serve`.) Después hay que abrir en el navegador http://localhost:4200.

Otros comandos útiles, también dentro de `app/`:

| Comando | Qué hace |
|---|---|
| `npm run build` | Compila el proyecto para producción en `dist/` |

La carpeta `node_modules` no se sube al repositorio; se genera con `npm install`.

## Tecnologías

- Angular 21 con componentes standalone, control de flujo `@for` y `@if`, y `input()` para pasar datos.
- Bootstrap 5.3: el CSS y el JS (`bundle`) están declarados en `angular.json` (`styles` y `scripts`).
- No hay CSS propio: solo clases y utilidades de Bootstrap.

## Estructura de componentes

Todos están en `app/src/app/components/` y se montan en `app.html`.

```
components/
├── navbar/           Barra fija con menú desplegable (dropdown) de actividades
├── cabecera/         Cabecera a pantalla completa con imagen de fondo y botones
├── actividades/      Array de actividades; genera una tarjeta por actividad con @for
├── actividad-card/   Tarjeta de una actividad (recibe `actividad` con input())
├── horarios/         Tabla de horarios semanales (@for anidado y @if)
├── monitores/        Equipo de monitores con foto, nombre y especialidad
├── faq/              Acordeón de preguntas frecuentes (ampliación)
└── pie-de-pagina/    Datos de contacto y año actual calculado con JavaScript
```

- **Paso de datos:** `Actividades` define el array y lo recorre con `@for`; cada elemento se pasa a `ActividadCard` con `[actividad]="actividad"`, y el hijo lo recibe con `input.required<Actividad>()`.
- **Rejilla:** `col-12 col-md-6 col-lg-4` en las actividades da 1, 2 y 3 tarjetas por fila según el tamaño.
- **Clases `col-*` en el host:** en Angular el elemento del componente queda entre `.row` y la columna, lo que rompería la rejilla. Por eso `ActividadCard` declara las clases de columna (y el `id` de cada actividad) en su propiedad `host`.
- **Dropdown y enlaces:** el menú de Actividades enlaza con el `id` de cada tarjeta (`actividad-<slug>`).

## Ampliaciones realizadas

- **Acordeón (`accordion`)** con preguntas frecuentes en el componente `faq`, generado con `@for` desde un array. Funciona con el JS de Bootstrap, y al abrir una pregunta se cierra la anterior.
- **Pipes de Angular:**
  - `uppercase` para los días de la tabla de horarios y las edades de cada actividad.
  - `currency` para la cuota mensual de cada actividad (por ejemplo `35,00 €`). Para que use el formato español se registra el locale `es` en `app.config.ts`.

## Uso de inteligencia artificial

Parte del código se ha desarrollado con ayuda de **Claude Code** (Anthropic), revisándolo y probándolo paso a paso. Se indica aquí para que quede constancia:

- Creación inicial del proyecto Angular y configuración de Bootstrap en `angular.json`.
- Generación de los componentes con `ng generate` y sus plantillas HTML con las clases de Bootstrap (las vistas y los estilos).
- Lógica de los componentes en TypeScript: arrays de datos, `@for`, `@if` e `input()`.
- Ampliaciones: componente `faq` con el acordeón y uso de los pipes `uppercase` y `currency` (incluido el locale `es`).
- Imágenes SVG de relleno (`app/public/hero.svg` y `app/public/monitores/`).
- Este README.

Los textos, los datos de ejemplo y su adaptación al ejercicio son de ejemplo y pueden modificarse.

[ Revisa esta lista y ajústala a lo que hayas escrito tú. ]
