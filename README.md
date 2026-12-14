# Image Gallery

Galería de imágenes interactiva hecha con React y TypeScript. Permite ordenar, seleccionar y eliminar imágenes.

Proyecto del Sprint 4 de IT Academy.

## Funcionalidades

- Galería responsive: 2 columnas en móvil, 4 en tablet y 5 en escritorio
- La primera imagen es la destacada y se ve más grande en escritorio
- Reordenar imágenes con drag & drop (ratón, pantalla táctil y teclado)
- Eliminar una imagen, con confirmación
- Seleccionar varias imágenes y eliminarlas a la vez

## Tecnologías

- React y TypeScript
- Vite
- Tailwind CSS y shadcn/ui
- dnd-kit
- Vitest y React Testing Library

## Instalación

Necesitas Node.js 22.12 o superior.

```bash
git clone https://github.com/onisEg/it-sprint4-images-gallery
cd it-sprint4-images-gallery
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Crea la versión de producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Ejecuta los tests |
| `npm run test:coverage` | Ejecuta los tests y muestra la cobertura |

## Estructura

```text
src/
├── components/   Gallery, ImageItem, SelectionBar y componentes de shadcn/ui
├── hooks/        useDragSensors: configuración del drag & drop
├── test/         Tests
├── types/        Tipo Image
└── utils/        reorderImages: calcula el nuevo orden
```

## Uso con teclado

1. Pulsa `Tab` hasta llegar a una imagen.
2. Pulsa `Espacio` para cogerla.
3. Muévela con las flechas.
4. Pulsa `Espacio` para soltarla o `Esc` para cancelar.

## Tests

Los tests cubren los componentes, la integración de la galería y el cálculo del nuevo orden. La cobertura supera el 80 %.

El movimiento de arrastre se ha probado manualmente en el navegador.