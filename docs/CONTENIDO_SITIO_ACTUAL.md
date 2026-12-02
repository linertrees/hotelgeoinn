# Inventario de contenido del sitio actual

> Extraído de <https://geoinnhotel.com/> (versión en español) el **2 de diciembre de 2026**.
> Es la fuente de verdad de textos, precios y datos que usan los wireframes.
> Los textos se copian tal cual aparecen en el sitio, salvo correcciones de espacios.

---

## 1. Datos generales

| Dato | Valor |
| --- | --- |
| Nombre comercial | Hotel GEO Inn |
| Razón social | Hotel Las Villas, C.A. · RIF J-31710345-9 |
| Ubicación | Av. Vencedores de Araure, entrada a autopista General Páez, salida a Barquisimeto, Araure 3303. Portuguesa, Venezuela |
| Teléfono / WhatsApp | +58 424-5879680 (Servicio al Cliente y Soporte 24/7) |
| Email | hotelgeoinn@gmail.com |
| Instagram | [@hotelgeoinn](https://www.instagram.com/hotelgeoinn) · Restaurante: [@restaurantlasespigas](https://www.instagram.com/restaurantlasespigas) |
| Facebook | [facebook.com/hotelgeoinn](https://www.facebook.com/hotelgeoinn/) |
| Idiomas | Español (`/es`, por defecto) e Inglés (`/en`) |
| Lema | "Hotel GEO Inn, donde los sueños se pueden tocar." |
| Posicionamiento | "La Embajada de la Hospitalidad" · "Somos la Casa Grande" |

### SEO actual (title / meta description)

| Página | Title | Description |
| --- | --- | --- |
| Inicio | Alojamiento en Araure, Portuguesa - Hotel GEO Inn | Descubre Hotel Geo Inn en el corazón de Araure, Portuguesa. Disfruta de habitaciones confortables, piscina, Full Day y la mejor gastronomía llanera. ¡Reserva hoy! |
| Nosotros | GEO INN: Su hotel premium en Araure, Portuguesa. - Hotel GEO Inn | La mejor opción para hospedaje de lujo. Nuestras habitaciones de primera (King, Confort, Doble) y la cocina de Las Espigas garantizan una estadía excepcional. |
| Restaurantes | Restaurantes - Hotel GEO Inn | En medio de nuestra sala está ese comedor familiar, el Restaurant Las Espigas… |
| GEO Espacios | GEO Espacios - Hotel GEO Inn | Disfrute de una estancia integral en Araure con espacios diseñados para su bienestar y productividad. |
| Habitaciones | Habitaciones - Hotel GEO Inn | (repite la de Inicio) |
| Galería | Galería - Hotel GEO Inn | `--` (vacía) |
| Contacto | Contacto - Hotel GEO Inn | (repite la de Inicio) |

### Menú actual

Inicio · Habitaciones · Restaurantes · GEO Espacios · Nosotros · Galería · Contacto
Barra superior: teléfono, botón "¡Reserva ahora!" (→ `/habitaciones`), selector de idioma.

### Footer actual

Teléfono, email, dirección · "Our Links." (Habitaciones, Términos y condiciones, GEO Espacios, Inicio, Noticias, Contacto, Restaurantes, Galería, Nosotros) · Newsletter "Subscribe to our newsletter to receive the latest news." · widget de clima (forecast7, Portuguesa) · "© GEO Inn | Hotel Las Villas, C.A. J-31710345-9 | Todos los derechos reservados." · banner de cookies (Esenciales / Analíticas / Marketing).

---

## 2. Inicio (`/`)

**Slider hero (3 diapositivas, imágenes de fondo):**
1. "Piscina & Relax en Portuguesa" — EL FULL DAY EN EL HOTEL GEO INN (`vista-aerea-piscina-hotel-geo-inn.webp`)
2. "Restaurant Las Espigas" — EL SABOR DE NUESTRA CASA GRANDE EN ARAURE (`restaurant-las-espigas-hotel-geo-inn.webp`)
3. "Hotel GEO Inn" — CONFORT EN HOSPEDAJE EN ARAURE (`vista-habitaciones-y-piscina-hotel-geo-inn.webp`)

**Buscador de disponibilidad** (sistema de reservas, no se toca): Seleccionar fechas · Habitaciones · Adultos · Niños (3 a 12 años) · "Ver disponibilidad".
`GET https://geoinnhotel.com/reservation/rooms` con `start_date`, `end_date`, `adults`, `children`, `rooms` (en fichas se añade `room_id`).

**Sobre nosotros** — antetítulo "LA EMBAJADA DE LA HOSPITALIDAD", título "Somos la Casa Grande":
> Esa casa que da hospitalidad a propios y visitantes, la que recibe y da largas despedidas, en la que se celebran y bendicen uniones, donde te diviertes y tienes un descanso casi terapéutico.
> Esa Casa Grande que te arropa con la naturaleza, la que tiene espacio para la brisa y la luna llanera.
> Estamos en el corazón de Venezuela, en ese ladito izquierdo del mapa, donde palpita el llano, donde corren agua de nacientes y ríos.
> Somos la pausa de un viaje o el destino esperado.
> Hotel GEO Inn, donde los sueños se pueden tocar.

CTA "DESCUBRE MÁS" → `/nosotros`. Imágenes: 2 fotos + firma ("disfruta, relájate, descansa").

**Habitaciones** — antetítulo "HABITACIONES PARA EL DESCANSO", título "Entre naturaleza y confort":
> En el Hotel GEO Inn la naturaleza te rodea mientras nuestras habitaciones te ofrecen un refugio reparador. Disfruta del alojamiento que te conectan directamente con el agua y te despierta con los tonos vibrantes de nuestros amaneceres llaneros. Equipadas con confort, las habitaciones King y Dobles son espacios para tu desconexión.

Carrusel con las 6 habitaciones (ver §4).

**Club GEO** — antetítulo "BIENESTAR COMPARTIDO":
> ¡Tú y un invitado pueden disfrutar de 3 meses de entrenamiento y relax!
> Aprovecha nuestro gimnasio y piscina con una MEMBRESÍA diseñada para quienes buscan lo mejor sin necesidad de hospedarse. ¡Sé parte de nuestra comunidad hoy mismo!

Plan: Club GEO · 2 Beneficiarios · Trimestral · **$160** · Gimnasio: de lunes a sábado · Piscina: todos los días de la semana · "SUSCRÍBETE" (→ WhatsApp).

**Full Day** — antetítulo "PLANES A MEDIDA":
> En un día soleado es el lugar ideal para relajarse, la naturaleza nos abraza. Piscina y un jacuzzi en las alturas. ¡Color y frescura al aire libre! Cualquier día de la semana. Acceso a piscina desde las 9:00 am a 6:00 pm.

CTA "CONOCE MÁS" (→ WhatsApp). Planes:
- **Full Day Geo — $20 por día:** acceso a la piscina de 9:00 am a 6:00 pm; un snack y una bebida no alcohólica. Snacks: ración de tequeños (8 unidades), burger clásica con papas fritas, tenders de pollo con papas fritas.
- **Full Day Inn — $8 por día:** acceso a la piscina de 9:00 am a 6:00 pm; consumo a la carta (no incluye snack ni bebidas).

**Video** — "Descubre el Hotel GEO Inn" (botón play que abre un modal de video sobre `descubre-geo-inn-2.webp`).

**Blog** — antetítulo "NOTICIAS DESTACADAS", título "Nuestro Blog":
> Bienvenidos al rincón digital de Hotel GEO Inn. Más que un lugar de descanso, somos tu puerta de entrada al corazón del llano venezolano. Hemos creado este espacio para compartir contigo los secretos mejor guardados de Portuguesa: desde sus imponentes paisajes naturales hasta su vibrante cultura agrícola y gastronómica. Queremos que cada vez que nos visites, ya sea físicamente o a través de estas líneas, te sientas como en casa.

Artículos:
| Fecha | Título | URL |
| --- | --- | --- |
| dic. 20, 2025 | Restaurant Las Espigas: Un paseo gastronómico en el corazón de Portuguesa | `/noticias/restaurant-las-espigas-un-paseo-gastronomico-en-el-corazon-de-portuguesa` |
| dic. 18, 2025 | Fe y Arquitectura: Guía para visitar el Santuario Nacional de la Virgen de Coromoto | `/noticias/fe-y-arquitectura` |
| oct. 15, 2025 | El Dorado de Portuguesa: Guía para visitar los campos de girasoles en Turén | `/noticias/el-dorado-de-portuguesa` |

---

## 3. Nosotros (`/nosotros`)

Título "Nosotros" · subtítulo "La Embajada de la Hospitalidad":
> En el Hotel GEO Inn comprendemos que la vida es un viaje y cada destino debe sentirse como un hogar.
> Elegirnos es sumergirse en la calidez de nuestra "Casa Grande", un refugio donde la vocación de servicio se fusiona con la identidad del llano el arte y la naturaleza.
> Somos más que una estancia; somos el punto de encuentro entre el confort moderno y el bienestar integral, diseñado para transformar cada momento en un bonito recuerdo desde el corazón de Portuguesa.

Debajo: bloque de Blog (mismos 3 artículos) y Newsletter: "¡Consigue las mejores ofertas! Con la suscripción disfruta del Hotel GEO Inn sin tener que pensar en ello" · "Suscribirse Ahora".

---

## 4. Habitaciones (`/habitaciones`)

Comunes a todas:
- Todo hospedaje incluye acceso a piscina y gimnasio.
- Restaurant "Las Espigas" de 6:30 a.m. a 10:30 p.m.
- Room Service · Planta eléctrica · Conexión Wi-Fi.
- Pet-friendly: "¡Amamos a los peluditos! Somos un espacio 100% pet-friendly, por lo que tu mascota puede quedarse contigo." Cargo adicional; consultar tarifa.
- Cancelación (texto de la ficha): reembolso completo con 14 días o más de antelación.
- Ayuda con la reserva: +58 424-5879680.

| Habitación | URL actual | Precio desde / noche | Capacidad | Resumen |
| --- | --- | --- | --- | --- |
| Habitación Confort | `/habitaciones/luxury-suite` | **$150** | 2 | Perfecta para recién casados, ejecutivos y celebraciones de aniversario. Un ambiente diseñado para el romance, la tranquilidad y el máximo confort. Lencería de primera calidad, sillón de lectura, masaya, Smart TV 50", lámparas de mesa, mini bar, bandeja con tazas y vasos, amenities superiores. |
| Habitación Doble (Planta Baja) | `/habitaciones/habitacion-doble-planta-baja` | **$130** | 4 | Acceso directo a la piscina. La opción perfecta para familias o grupos que viajan juntos. |
| Habitación Doble para Personas con Movilidad Reducida (Planta Baja) | `/habitaciones/habitacion-doble-para-pmr` | **$130** | 4 | Ideal para personas con movilidad reducida que viajan en familia o en grupo. Espaciosa ducha totalmente accesible para sillas de ruedas. |
| Habitación Doble (2do y 3er piso) | `/habitaciones/habitacion-doble` | **$120** | 4 | La opción perfecta para familias o grupos que viajan juntos. |
| Habitación King (Planta Baja) | `/habitaciones/habitacion-king-1-planta-baja` | **$110** | 2 | Acceso directo a la piscina. Ideal para parejas o viajeros individuales. Cama tamaño King. |
| Habitación King (2do y 3er piso) | `/habitaciones/habitacion-king` | **$100** | 2 | Ideal para parejas o viajeros individuales que buscan un descanso cómodo. Cama tamaño King. |

Equipamiento de Dobles y King: cafetera, microondas y nevera; secador de cabello, plancha y mesa para planchar, caja fuerte, televisor.

Características (lista de iconos de la ficha):
- **Todas:** Wi-Fi, Aire Acondicionado, Caja fuerte digital, Secador de pelo profesional, Plancha y tabla de planchar, Set de ganchos para ropa, Amenidades de baño, Room Service, Planta eléctrica.
- **King (ambas) y Confort:** + Smart TV HD.
- **Confort:** + Ducha de lluvia, Grifería premium, Toallas de alta calidad, Minibar surtido, Ropa de cama premium, Colchón premium.

---

## 5. GEO Espacios (`/geo-espacios`)

Título "GEO Espacios" · "Todo para su disfrute".

**Piscina** — "El refugio donde el cielo se encuentra con el agua":
> La vida es un viaje, y cada viajero merece un oasis para reencontrarse con su esencia. En el corazón de nuestra Casa Grande, te espera una experiencia de frescura absoluta diseñada para tu relajación total. Nuestra piscina de aguas cristalinas es una invitación a sumergirte en la serenidad y dejarte abrazar por el sol llanero, rodeado de la exuberancia que solo nuestra tierra puede ofrecer.
- Espejos de agua para el disfrute de grandes y pequeños.
- Área de solárium, el espacio perfecto para descansar bajo el infinito cielo azul.
- Un entorno tropical donde la vegetación y el diseño se fusionan para tu bienestar.

**Salones para eventos y celebraciones:**
> Un espacio diseñado con la comodidad para realizar eventos, celebraciones y reuniones corporativas. Se adapta a la capacidad de personas, dividida en los salones Sol, Luna y Tierra.
- Planta eléctrica 24/7 · Estacionamiento privado · Servicio de coffee break y buffet.

**GEO Gym:**
> Bajo la estructura ancestral de nuestra churuata, el bienestar encuentra su equilibrio perfecto. En el Hotel GEO Inn, el entrenamiento no es solo una rutina, es un encuentro entre tu fuerza y la serenidad de la naturaleza.
- Ambiente climatizado · Acceso incluido para todos nuestros huéspedes.

**Detalles Inn:**
> Detalles Inn no es solo una tienda, es un rincón de inspiración diseñado para que guardes la esencia de tu paso por Portuguesa. Es una ventana al talento de reconocidos artistas plásticos, especialmente manos venezolanas que transforman la materia en piezas únicas e irrepetibles. Llévate una pieza con alma y haz que la magia de Venezuela te acompañe siempre.
- Souvenirs y regalos exclusivos · Variedad de detalles para toda ocasión.

**Parque Infantil:**
> Un ambiente al aire libre seguro y divertido, rodeado de naturaleza donde los niños pueden explorar y jugar de forma creativa durante su estancia.
- Columpios, toboganes y estructura segura · Rodeado de abundante vegetación natural.

---

## 6. Restaurantes (`/restaurantes`)

**Restaurant Las Espigas:**
> En medio de nuestra sala está nuestro comedor familiar, el Restaurant Las Espigas, donde promovemos y nos inspiramos en los productos e ingredientes locales, para convertir la cocina en un paseo gastronómico universal, atendiendo la esencia venezolana. La tradición e innovación nos sostienen, nos hace integral y versátil.
> Visita @restaurantlasespigas para consultar nuestro menú.

**Churuata:**
> En nuestra churuata no solo podrás disfrutar de los cortes de carne a las brasas, sino además de los snacks y bebidas junto a la piscina. Contamos con planes de acceso a la piscina por un día. → "Conoce más sobre nuestro Full Day".

**Café Guarapo (barra del lobby):**
> Te recibimos con la barra de Café Guarapo en la entrada de nuestro lobby, donde la mirada te lleva a pasear por los espacios amplios de la Casa Grande. Desde un café, batidos de frutas, un coctel puedes saborear desde este aquí. Somos la Embajada de Café San Salvador, un aroma que cautiva tus sentidos.

**Servicio a tu medida, todo el día:**
- **Horario extendido:** te esperamos desde las 6:30 am hasta las 10:30 pm.
- **Room Service:** si prefieres la intimidad de tu habitación, llevamos nuestro menú hasta tu puerta.
- **Eventos & Banquetes:** contamos con amplios espacios para celebraciones y diseñamos menús especiales para eventos y banquetes.

---

## 7. Galería (`/galeria`)

**Actualmente vacía** (solo muestra el título y `--`). Hay que construirla desde cero.

---

## 8. Contacto (`/contacto`)

- Dirección de Oficina: Av. Vencedores de Araure, entrada a autopista General Páez, salida a Barquisimeto, Araure 3303.
- +58 424-5879680 · Servicio al Cliente y Soporte 24/7.
- Escríbenos: hotelgeoinn@gmail.com
- Formulario "Ponte en Contacto": Nombre*, Email*, Dirección, Teléfono, Asunto, Mensaje*, "Acepto los Términos y la Política de Privacidad", Enviar.

---

## 9. Términos y condiciones (`/terminos-y-condiciones`) — resumen

- **Reservas y pagos:** garantía con depósito previo; IVA incluido; +3% IGTF si se paga en divisas. Métodos: efectivo (Bs, USD, EUR), tarjetas de débito y crédito, pago móvil, transferencias y Zelle.
- **Check-in:** desde las 3:00 pm (ID con foto; menores con partida de nacimiento). **Check-out:** antes de la 1:00 pm. Early check-in / late check-out sujeto a disponibilidad (50% de una noche).
- **Cancelación:** sin cargo con más de 48/72 h; no-show o tardía se cobra la estancia; reembolso con 24 h de aviso, 5 a 10 días hábiles.
- **Convivencia:** hotel 100% libre de humo; silencio de 11:00 pm a 8:00 am; el huésped responde por daños.
- **Mascotas:** pet friendly con aviso previo y suplemento.
- Cajas de seguridad en habitaciones; derecho de admisión.

---

## 10. Hallazgos e inconsistencias a corregir

| # | Hallazgo | Dónde | Se resuelve en |
| --- | --- | --- | --- |
| 1 | **Política de cancelación contradictoria:** las fichas dicen "reembolso completo con 14 días" (texto del demo RioRelax) y los Términos dicen "sin cargo con más de 48/72 h". | Fichas de habitación vs. Términos | Panel (confirmar con el cliente) |
| 2 | **Enlace de WhatsApp mal formado:** `phone=5804245879680` lleva un `0` extra tras el código de país; el formato correcto es `584245879680`. | Todos los CTA de WhatsApp | Panel / tema |
| 3 | Galería vacía. | `/galeria` | Contenido + nuevo diseño |
| 4 | Slug heredado del demo: "Habitación Confort" vive en `/habitaciones/luxury-suite`. | Habitaciones | Panel (con redirección 301) |
| 5 | Restos en inglés del demo: "Our Links.", "Subscribe to our newsletter to receive the latest news." | Footer (versión ES) | Panel (widgets / traducciones) |
| 6 | Desincronización ES/EN: Club GEO $160 vs 170$, PMR "Planta Baja" vs "3er piso", textos mezclados. | `/en` | Panel |
| 7 | Meta descriptions repetidas (Habitaciones, Contacto = Inicio) y Galería con `--`. | SEO | Panel |
| 8 | Imagen de la Doble PMR reutiliza la foto de la Doble 2do y 3er piso. | Inicio | Contenido |
| 9 | Menú móvil duplicado en el DOM (Tailwind UI inyectado dos veces). | Header | Tema |
| 10 | Los CTA de Full Day y Club GEO van a WhatsApp sin mensaje precargado. | Inicio | Tema (añadir `text=`) |
| 11 | No existe página propia de Full Day ni de eventos; la info está repartida en Inicio, Restaurantes y GEO Espacios. | Arquitectura | Nuevo diseño |

## 11. Stack observado en producción

Laravel + Botble CMS (tema basado en RioRelax), plugin `hotel` para reservas, plantillas Blade con **Tailwind CSS v4** y **Alpine.js** (`x-data`, `@click`) en el front. Imágenes en Contabo Object Storage (`usc1.contabostorage.com/...:geoinn-villas/`) en formato `.webp`.
