# Hotel GEO Inn · Refrescamiento web

Rediseño front-end (HTML y CSS) del sitio <https://geoinnhotel.com/> del **Hotel GEO Inn**, en Araure, Portuguesa (Venezuela).

El objetivo es refrescar toda la estructura del sitio, mejorar la experiencia de usuario, modernizar las animaciones, actualizar las imágenes y sumar recorridos guiados por scroll (*scrollytelling*). **El sistema de reservas no se modifica:** el nuevo diseño solo lo enlaza.

## Documentación

| Documento | Para qué sirve |
| --- | --- |
| [docs/DEFINICION_PROYECTO.md](docs/DEFINICION_PROYECTO.md) | Objetivos, principios, nueva arquitectura de información, recorridos por scroll y **plan por fases** |
| [docs/CONTENIDO_SITIO_ACTUAL.md](docs/CONTENIDO_SITIO_ACTUAL.md) | Inventario completo de textos, precios, habitaciones, servicios, contacto y **hallazgos a corregir** del sitio actual |

## Wireframes

Wireframes navegables en HTML/CSS con el contenido real del hotel. Imágenes y videos se representan con bloques grises con un icono de imagen o de video.

| Página | Archivo |
| --- | --- |
| Inicio | [wireframes/index.html](wireframes/index.html) |
| Nosotros | [wireframes/nosotros.html](wireframes/nosotros.html) |
| Espacios › Habitaciones | [wireframes/habitaciones.html](wireframes/habitaciones.html) · ficha: [wireframes/habitacion.html](wireframes/habitacion.html) |
| Espacios › Geoespacios | [wireframes/geoespacios.html](wireframes/geoespacios.html) |
| Espacios › Restaurante | [wireframes/restaurante.html](wireframes/restaurante.html) |
| Galería | [wireframes/galeria.html](wireframes/galeria.html) |
| Contacto | [wireframes/contacto.html](wireframes/contacto.html) |

### Cómo verlos

No hace falta instalar nada. Abre `wireframes/index.html` en el navegador, o sirve la carpeta:

```bash
cd wireframes && python3 -m http.server 8000
# http://localhost:8000
```

### Convenciones del wireframe

- `▣ Imagen` / `▶ Video`: bloque gris con icono; la etiqueta describe la toma que irá ahí.
- `[SCROLLY]`: recorrido guiado por scroll (sección fijada que cambia mientras se avanza).
- `[ANIM]`: animación o microinteracción prevista. El atributo `data-anim` del HTML describe el comportamiento.
- Los formularios de disponibilidad envían al sistema de reservas actual (`/reservation/rooms`).

## Contexto técnico

El sitio en producción corre sobre **Laravel + Botble CMS** (tema basado en RioRelax) con el plugin `hotel` para las reservas, y plantillas Blade con Tailwind CSS y Alpine.js. Este repositorio contiene, por ahora, el diseño y los prototipos estáticos. En la fase de integración el diseño se portará al tema de Botble (`platform/themes/<tema>/`) en una rama de ensayo, sin tocar `platform/plugins/hotel`. Ver la fase 5 del plan.

## Flujo de trabajo

- `main`: versión aprobada.
- Cada fase se trabaja en una rama (`fase-N/...`) y entra por pull request.
