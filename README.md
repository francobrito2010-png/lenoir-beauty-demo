# Lenoir Beauty — web demo (DE / EN)

Muestra privada hecha por **Franco Antonio** para Lenoir Beauty, Rennweg 22, 8001 Zürich.
Web estática (HTML + CSS + JS vanilla, sin dependencias). Fuentes alojadas en el propio servidor (RGPD/revDSG).

## Qué es real y de dónde sale
| Dato | Fuente |
|---|---|
| Fotos, logo, textos de la fundadora | web actual lenoirbeauty.ch (Squarespace) |
| Servicios, precios, duraciones, abos | agenda online Salonkee del salón (dic. 2026) |
| Horario | Salonkee / Treatwell |
| Valoraciones (4,9/1.948 · 5,0/23 · 4,7/42) | Treatwell · Salonkee · Google Maps |
| Reseñas citadas | Treatwell y Salonkee, sin cambios |
| UID, pagos (TWINT, tarjeta, efectivo) | Salonkee |

Todos los botones "Buchen / Book" abren la agenda real de Salonkee (DE o EN según idioma).
Treatwell **no** acepta reservas para este salón (dic. 2026), por eso no se usa.

## A confirmar con la clienta (`// CONFIRMAR` en data.js)
1. Teléfono principal: web +41 76 562 91 75 · Salonkee +41 78 210 02 80.
2. Horario: la web actual dice Lu/Mi–Vi 11–20; Salonkee 10–19.
3. Precios: la web actual muestra precios más bajos que Salonkee (p. ej. Manicure Classic 84 vs 94).
4. Forma jurídica / responsable para el Impressum.

## Editar
- Todo el contenido: `data.js` (servicios, precios, horario, reseñas, galería).
- Textos fijos DE/EN: `js/i18n.js`.
- Diseño: tokens al inicio de `css/styles.css`.

## Al lanzar la web real
Quitar `noindex` del `<head>`, cambiar `robots.txt` a `Allow: /`, quitar `X-Robots-Tag` en `_headers`,
quitar el sello demo y apuntar `og:image` al dominio final.

## Ver en local
`node servir.mjs . 5190` → http://localhost:5190
