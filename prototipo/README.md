# Prototipo · Hotel GEO Inn

Página única de alta fidelidad (`index.html`, HTML + CSS + un poco de JS, sin dependencias) que recorre Inicio, Nosotros, Un día en la Casa Grande, Habitaciones, Geoespacios, Full Day, Restaurante, Galería, Blog, Preguntas y Contacto.

Versión actual: **prototipo 2** (QA de diseño del 18 dic. 2026). Detalle de los cambios y la lista de mejoras pendientes en [docs/QA_DISENO_PROTOTIPO_2.md](../docs/QA_DISENO_PROTOTIPO_2.md).

## Sistema

- **Color:** pino `#274948` (primario), pino oscuro `#1a3433`, hoja `#076324` (solo enlaces y foco), tinta `#101010`, gris `#4a4a4a`, línea `#e1e1e1`, papel `#ffffff` y `#f3f4f2`. Sin naranja.
- **Tipografía:** Readex Pro, una familia y tres pesos (300, 400, 500). Escala de cuarta justa sobre 17 px; los tamaños están en variables `--fs-*`.
- **Espacio:** base de 8 px (`--s1` a `--s6`), mismo ritmo vertical en todas las secciones.
- **Formas:** fotos con 4 px de radio, controles con 6 px. Botones rectangulares sin iconos.
- **Movimiento:** un solo momento, el recorrido "Un día en la Casa Grande" (foto fija que cambia con el scroll). Todo se desactiva con `prefers-reduced-motion`.

## Fotos

- `img/fotos/`: 30 fotos de la sesión de septiembre 2026. Son **pruebas sin editar con marca de agua**; se reemplazan por la versión editada con el mismo nombre de archivo (`código-descripción.webp`).
- `img/hero.webp`: escena generada con IA a partir de fotos reales (aprobada en el prototipo 1).
- El resto de `img/` son las imágenes del sitio actual (habitaciones, gimnasio, parque, blog, logos).

## Reservas

El buscador del hero no reserva: arma un enlace GET a `https://geoinnhotel.com/reservation/rooms` con `start_date`, `end_date`, `adults`, `children` y `rooms`. Falta confirmar el formato de fecha que espera el sistema (el prototipo envía `dd-mm-aaaa`).
