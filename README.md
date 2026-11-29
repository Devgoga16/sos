# SOS Conductores · Web

Landing de SOS Conductores hecha con [Astro](https://astro.build).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (solo la primera vez) |
| `npm run dev` | Abre el sitio en modo desarrollo en http://localhost:4321 |
| `npm run build` | Genera el sitio listo para publicar en `dist/` |
| `npm run preview` | Muestra localmente la versión de `dist/` |

## Dónde cambiar cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, WhatsApp, correo, Facebook, título y descripción | `src/data/sitio.ts` |
| Opciones del menú | `src/data/sitio.ts` (`menu`) |
| Tarjetas de «¿Por qué elegirnos?» | `src/data/beneficios.ts` |
| Preguntas frecuentes y sus filtros | `src/data/faq.ts` |
| Textos de cada sección | `src/components/*.astro` |
| Colores, modo claro/oscuro y estilos | `src/styles/global.css` |
| Interacciones (WhatsApp, tema, menú, formulario) | `src/scripts/main.js` |
| Logos, favicon y manual de marca | `public/assets/brand/` |

## Estructura

```
src/
  pages/index.astro       Página principal (arma las secciones)
  layouts/Layout.astro    <head>, tema, íconos y botones flotantes
  components/             Una sección por archivo
  data/                   Datos editables (contacto, menú, beneficios, FAQ)
  styles/global.css       Estilos globales
  scripts/main.js         Comportamiento de la página
public/assets/brand/      Logos (SVG/PNG), favicon y manual de marca
docs/                     Presentación en PDF, referencias y la versión HTML anterior
```
