# Jet Booking

Proyecto web estatico inicial para Jet Booking, una agencia independiente de private jet charter que trabaja con Villiers para estimaciones, empty legs y solicitudes de precio confirmado.

## Archivos principales

- `index.html`: estructura de la pagina.
- `styles.css`: estilos responsive.
- `script.js`: interaccion basica del formulario y resumen de ruta.
- `public/images/private-jet-hero.svg`: visual principal de portada.
- `PLAN_MAESTRO.md`: roadmap vivo de Jet Booking.
- `ESTRATEGIA.md`: estrategia inicial y capacidades MCP.

## Como abrirlo

Abre `index.html` directamente en el navegador. No requiere instalacion ni servidor local.

## Publicacion GitHub Pages

Este proyecto puede publicarse directamente con GitHub Pages desde la rama `main` y carpeta `/root`.

Ver [GITHUB_PAGES.md](GITHUB_PAGES.md).

## Nota de integracion MCP

No pongas el token MCP en el navegador. La integracion debe hacerse desde un backend propio:

1. El visitante introduce origen, destino, pasajeros y tipo de viaje.
2. El backend llama a `get_jet_estimate`.
3. La web muestra el rango de precio al visitante.
4. Solo si el visitante acepta continuar, el backend llama a `request_jet_confirmation`.

Este flujo es obligatorio para proteger la cuenta de afiliado y mantener la calidad de los leads.
