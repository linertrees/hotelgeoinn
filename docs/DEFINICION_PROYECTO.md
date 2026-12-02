# Definición del proyecto: refrescamiento web Hotel GEO Inn

| | |
| --- | --- |
| Cliente | Hotel GEO Inn (Hotel Las Villas, C.A.) · Araure, Portuguesa, Venezuela |
| Sitio actual | <https://geoinnhotel.com/> |
| Alcance | Front-end (HTML y CSS). Refrescamiento completo de estructura, UX, animaciones e imágenes |
| Fuera de alcance | Sistema de reservas (plugin `hotel` de Botble), pagos, base de datos y backend. **Solo se enlaza** |
| Fecha de inicio | 2 de diciembre de 2026 |

---

## 1. Objetivo

Renovar la experiencia web del Hotel GEO Inn para que transmita lo que el hotel ya dice de sí mismo —*"la Casa Grande"*, *"la Embajada de la Hospitalidad"* en el corazón del llano— con una navegación más clara, contenido mejor organizado, fotografía y video actualizados, y una capa de animación y recorridos guiados por scroll (*scrollytelling*) que convierta la visita en una experiencia.

### Objetivos medibles

1. **Llevar más visitas al buscador de reservas:** el buscador visible en la primera pantalla de Inicio y un CTA de reserva fijo en todas las páginas.
2. **Hacer visibles los productos que no son hospedaje:** Full Day, Club GEO, salones de eventos y restaurante tendrán su propia sección con CTA directo a WhatsApp con mensaje precargado.
3. **Ordenar la información:** agrupar Habitaciones, GEO Espacios y Restaurante bajo el menú **Espacios**.
4. **Rendimiento y accesibilidad:** Lighthouse ≥ 90 en móvil (rendimiento, accesibilidad, SEO); WCAG 2.1 AA; animaciones que respetan `prefers-reduced-motion`.
5. **Corregir las inconsistencias detectadas** (ver [CONTENIDO_SITIO_ACTUAL.md §10](CONTENIDO_SITIO_ACTUAL.md#10-hallazgos-e-inconsistencias-a-corregir)).

## 2. Principios

- **No tocar reservas.** Los formularios de disponibilidad envían a `https://geoinnhotel.com/reservation/rooms` con los mismos campos que hoy (`start_date`, `end_date`, `adults`, `children`, `rooms`, `room_id`). Las fichas enlazan a las URLs actuales.
- **Contenido real primero.** Los wireframes usan el texto y los precios reales del sitio, no *lorem ipsum*.
- **Mobile first.** La mayoría de los huéspedes llega por Instagram y WhatsApp desde el teléfono.
- **El movimiento acompaña, no estorba.** Cada animación tiene un propósito narrativo; todo el contenido es legible sin JavaScript y sin animación.
- **Compatible con la arquitectura existente.** El diseño final se integrará como tema de Botble (Blade + Tailwind) siguiendo el [documento de contexto técnico](../README.md#contexto-técnico), sin migraciones destructivas.

## 3. Nueva arquitectura de información

```text
Inicio
Nosotros
Espacios ▾
  ├── Habitaciones        (listado + plantilla de ficha)
  ├── Geoespacios         (piscina, Full Day, Club GEO, salones, GEO Gym, Detalles Inn, parque infantil)
  └── Restaurante         (Las Espigas, Churuata, Café Guarapo, servicios)
Galería
Contacto
[Reservar]  ← CTA fijo, abre el buscador
```

Cambios respecto a hoy:
- "Restaurantes", "GEO Espacios" y "Habitaciones" pasan a un submenú desplegable **Espacios**.
- **Full Day** y **Club GEO** se mueven a Geoespacios (con resumen y CTA en Inicio).
- Blog y Términos se mantienen enlazados en el footer (no se rediseñan en esta fase).

## 4. Recorridos por scroll y animaciones previstas

| Página | Recorrido (scrollytelling) | Animaciones |
| --- | --- | --- |
| Inicio | **"Un día en la Casa Grande"**: panel visual fijo mientras avanzan 6 momentos (amanecer en la habitación → café en Guarapo → piscina → almuerzo en Las Espigas → atardecer en la churuata → luna llanera) | Hero con video de fondo y titulares por palabras; buscador flotante; contadores; carrusel de habitaciones con arrastre; *parallax* suave |
| Nosotros | **Manifiesto "Somos la Casa Grande"** que se ilumina línea a línea al hacer scroll + **línea horizontal fijada** con los 4 pilares (hospitalidad, llano, arte, naturaleza) | Revelado de texto; imágenes que se escalan al entrar |
| Habitaciones | Comparador de habitaciones fijo con filtros (ubicación, capacidad, precio) | Tarjetas que entran escalonadas; galería de ficha con *scroll-snap* |
| Geoespacios | **Plano ilustrado del hotel fijo** con puntos que se encienden según el espacio que se lee | Zoom suave sobre el plano; contadores de horario |
| Restaurante | **"Del amanecer a la noche" (6:30 am → 10:30 pm)**: línea de tiempo con el cielo cambiando de color | Cambio de fondo progresivo; platos en *parallax* |
| Galería | — | Filtros por categoría; mosaico con aparición escalonada; visor a pantalla completa |
| Contacto | — | Mapa con marcador animado; validación de formulario en vivo |

**Técnica prevista:** CSS *scroll-driven animations* (`animation-timeline: view()` / `scroll()`) como base, con `IntersectionObserver` como respaldo para Safari antiguo; GSAP + ScrollTrigger solo si el prototipo de alta fidelidad lo justifica. Todo desactivado con `prefers-reduced-motion: reduce`.

En los wireframes, cada zona animada lleva una etiqueta `[ANIM]` o `[SCROLLY]` y un atributo `data-anim` / `data-scrolly` que describe el comportamiento.

## 5. Plan por fases

| Fase | Nombre | Entregables | Estado |
| --- | --- | --- | --- |
| **0** | Descubrimiento y definición | Inventario de contenido, hallazgos, README, este documento | ✅ Este PR |
| **1** | Wireframes de estructura | Wireframes HTML/CSS navegables de Inicio, Nosotros, Habitaciones (+ ficha), Geoespacios, Restaurante, Galería y Contacto, con contenido real y zonas de animación marcadas | ✅ Este PR (para revisión) |
| **2** | Dirección visual | Moodboard, paleta, tipografías, iconografía, sistema de componentes (tokens CSS), lineamientos de fotografía y video | Pendiente |
| **3** | Producción de imágenes y video | Lista de tomas, sesión de fotos/video (o generación asistida), edición, exportación `.webp`/`.avif` y video corto para el hero | Pendiente |
| **4** | Prototipo de alta fidelidad | HTML/CSS final con animaciones y scrollytelling funcionando, responsive y accesible | Pendiente |
| **5** | Integración en Botble (staging) | Portar el prototipo a Blade dentro de `platform/themes/<tema>/` en una rama de ensayo, sin tocar `platform/plugins/hotel` | Pendiente |
| **6** | QA | Accesibilidad (WCAG 2.1 AA), rendimiento (Lighthouse), SEO (titles, descriptions, datos estructurados `Hotel`), pruebas del flujo de reserva enlazado, ES/EN | Pendiente |
| **7** | Pase a producción | Respaldo completo, subida de archivos del tema, limpieza de caché del CMS, verificación | Pendiente |

**En paralelo (desde el panel `/admin`, sin código):** corregir la política de cancelación, el enlace de WhatsApp, los textos en inglés del footer, la sincronización ES/EN, las meta descriptions y el slug `luxury-suite` (con redirección 301).

## 6. Decisiones pendientes del cliente

1. ¿Cuál es la política de cancelación vigente: 14 días o 48/72 horas?
2. ¿Hay video del hotel existente (el del modal "Descubre el Hotel GEO Inn") o se produce nuevo?
3. ¿El contacto debe seguir usando el formulario del CMS o priorizamos WhatsApp?
4. ¿Se quiere una página propia para Eventos (salones Sol, Luna y Tierra) en una fase posterior?
5. ¿Capacidades de los salones y menú del restaurante para publicarlos?
6. ¿Se mantiene el inglés en el lanzamiento o se publica primero en español?

## 7. Estructura del repositorio

```text
README.md
docs/
  DEFINICION_PROYECTO.md       ← este documento
  CONTENIDO_SITIO_ACTUAL.md    ← inventario de textos, precios, datos y hallazgos
wireframes/
  index.html                   ← Inicio
  nosotros.html
  habitaciones.html
  habitacion.html              ← plantilla de ficha (ejemplo: Habitación Confort)
  geoespacios.html
  restaurante.html
  galeria.html
  contacto.html
  assets/css/wireframe.css
  assets/js/wireframe.js       ← solo menú móvil y estado de pasos del scrollytelling
```
