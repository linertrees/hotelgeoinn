# Prototipo 1 · Hotel GEO Inn

Primer prototipo de alta fidelidad para mostrar al cliente. Es una sola página (`index.html`, HTML + CSS + un poco de JS, sin dependencias) que recorre Inicio, Nosotros, Espacios (Habitaciones, Geoespacios, Restaurante), Galería y Contacto.

**Vista previa:** https://claude.ai/artifact/AvA8aUUK3kgg6HE6teJRC8 (privada hasta que se comparta desde el menú Compartir).

## Dirección visual

- **Idea:** la Casa Grande bajo el cielo del llano. Una escena ilustrada (morichales, la casa iluminada, la piscina) abre el sitio de noche y vuelve en el recorrido "Un día en la Casa Grande", donde el cielo pasa del amanecer a la luna según se baja.
- **Color:** noche llanera `#0d2629`, blanco, naranja atardecer `#e8762c` (acento) y verde moriche `#2f5d4a`.
- **Tipografía:** Inter Tight (titulares) e Inter (texto).
- **Referencia:** el video que compartió Gustavo (hero oscuro con logotipo gigante, botón en píldora naranja, bloques editoriales y footer con el nombre a toda la anchura), adaptado al hotel.

## Animaciones

- Titular del hero que entra palabra por palabra; morichales que se mecen.
- Scrollytelling "Un día": escena fija, 6 momentos, cambio de cielo, sol y luces de la casa.
- Texto del manifiesto que se ilumina al hacer scroll; fotos que se abren (clip-path) y bloques que suben al entrar (CSS scroll-driven animations; en navegadores sin soporte todo aparece visible).
- Carrusel de habitaciones con filtros, flechas y teclado; galería en cinta continua; header que pasa de transparente a sólido.
- Todo se desactiva con `prefers-reduced-motion`.

## Pendiente

- Fotos y video reales (los bloques de color con icono son provisionales).
- Verificar el formato de fecha que espera `/reservation/rooms` (el prototipo envía `dd-mm-aaaa`).
- Formularios de contacto y newsletter: en el prototipo no envían nada; se conectan al CMS en la integración.
