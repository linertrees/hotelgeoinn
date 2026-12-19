# QA de diseño · Prototipo 2

Revisión del prototipo 1 (`prototipo/index.html`) y cambios aplicados el 18 de diciembre de 2026. Referencias: guía de diseño front-end, crítica de diseño y revisión WCAG 2.1 AA.

## Lo que se encontró

| Tema | Problema en el prototipo 1 | Cambio en el prototipo 2 |
| --- | --- | --- |
| Jerarquía tipográfica | h1, h2, h3, cifras y etiquetas compitiendo con cinco pesos (300 a 700) y tamaños sin escala común | Una escala de cuarta justa sobre 17 px y tres pesos: 300 para titulares grandes, 400 para texto, 500 para h3, botones y etiquetas |
| Etiquetas sobre los títulos | Cada sección abría con un punto verde y una etiqueta tipo "Espacios · Habitaciones" que repetía el título | Eliminadas. El h2 nombra la sección y el párrafo de apoyo dice para qué sirve |
| Botones | Píldora con círculo blanco y flecha ↗ que giraba al pasar el ratón; tres variantes que se anulaban entre sí (en Contacto el botón quedaba blanco sobre blanco) | Botón rectangular de 6 px, sin icono, 48 px de alto mínimo. Tres variantes claras: sólido, claro (sobre verde) y de línea |
| Movimiento | Todo subía al entrar en pantalla, texto que cambiaba de color al hacer scroll, dos cintas que se movían solas, zoom en las fotos al pasar el ratón | Se conserva un solo momento: el recorrido "Un día en la Casa Grande". El resto es estático |
| Patrones genéricos | Cifras gigantes con etiqueta pequeña, cuadrícula tipo bento con degradados, tarjetas de precios idénticas, barra de horario con degradado, "GEO INN" gigante en el footer, separadores con punto medio | Datos prácticos en una lista legible, espacios con foto y texto debajo, precios como lista con su acción, horario en una frase, footer sin adorno |
| Espaciado | Rellenos distintos en cada bloque y radio de 22 px en todo | Base de 8 px, el mismo ritmo vertical en todas las secciones, fotos con 4 px y controles con 6 px |
| Imágenes | Hero y "Un día" con escenas generadas; habitaciones repetidas | 30 fotos reales de la sesión de septiembre (pruebas sin editar) en Nosotros, Un día, Geoespacios, Full Day, Restaurante y Galería |
| Accesibilidad | Sin enlace para saltar al contenido, submenú que no cerraba al hacer clic fuera, controles de 40 px, confirmaciones sin anunciar | Enlace "Saltar al contenido", submenú con Escape y clic fuera, objetivos táctiles de 44 a 48 px, mensajes con `aria-live`/`role=status`, contraste AA comprobado |
| Responsive | En móvil la foto de la piscina forzaba un ancho de 469 px y aparecía scroll horizontal | Corregido; probado a 390 px (iPhone 13) y 1440 px |
| Textos | Mezcla de tú y usted, anglicismos (check-in) en la interfaz | Tú en todo el sitio, "llegada" y "salida" en el buscador y las preguntas frecuentes |

## Fotos

- Las 1.375 fotos de la carpeta `Assets/Galería (Cliente)` son **pruebas sin editar con marca de agua** del fotógrafo. Su nota pide elegir 60 y entregarlas en un Word en orden numérico.
- La propuesta de 60 está en `Documentos/fase-2/Seleccion-60-fotos-GEO-Inn.docx` (carpeta del proyecto).
- Las 30 que usa el prototipo están en `prototipo/img/fotos/`, con nombre `código-descripción.webp`. Cuando llegue la versión editada se reemplaza el archivo con el mismo nombre y desaparece la marca de agua.
- Las fotos de habitaciones siguen siendo las del sitio actual porque no se puede confirmar, solo con las pruebas, qué tipo de habitación muestra cada una.

## Qué más se puede mejorar, por prioridad

1. **Fotos editadas.** Enviar la selección al fotógrafo. Sin ellas el sitio no puede salir con fotos reales.
2. **Confirmar datos pendientes del cliente.** Política de cancelación (14 días o 48/72 h), precio de Club GEO ($160 o $170), capacidades de los salones, menú del restaurante e historia del hotel.
3. **Formato de fecha del sistema de reservas.** Comprobar en `geoinnhotel.com/reservation/rooms` si espera `dd-mm-aaaa`; un error ahí rompe la conversión principal.
4. **Fotos de cada habitación.** Pedir al hotel el número o tipo de cada habitación fotografiada para poner una foto distinta y correcta en cada tarjeta (hoy la doble accesible repite la de la doble).
5. **Páginas internas.** Pasar este sistema a las fichas de habitación, Geoespacios, Restaurante, Galería y Contacto (los wireframes ya existen).
6. **Versión en inglés.** El enlace "English" es un marcador; definir si se traduce todo o solo lo esencial.
7. **Rendimiento.** Servir las fotos en dos tamaños (`srcset` de 800 y 1600 px) y la fuente desde el propio servidor; hoy las fotos pesan 5,3 MB en total.
8. **Autorizaciones de imagen.** Confirmar que el hotel tiene permiso de uso de las personas fotografiadas, en especial de los menores.
9. **Integración en Botble.** Llevar los tokens (colores, escala, espacios) a variables de Tailwind del tema para que el sitio final no se desvíe del prototipo.
10. **SEO local.** Datos estructurados de hotel (`schema.org/Hotel`), títulos por página y ficha de Google Business coherente con la web.
