# Portfolio — Samuel Hernán

Web de presentación y proyectos de Samuel Hernán, desarrollador web freelance.
Es un sitio estático (HTML + CSS + un poco de JavaScript), sin build ni dependencias.

## Ver en local

Abre `index.html` directamente o sirve la carpeta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Inicio: portada, quién soy, proyectos destacados y contacto |
| `proyectos.html` | Listado de proyectos en cuadrícula bento con filtros (Apps / Webs) y "Ver todos los proyectos" |
| `trayectoria.html` | Formación, experiencia, con lo que trabajo, idiomas y descarga de CV |
| `proyecto-somxarxa.html` | Ficha del panel de leads de SomXarxa |
| `proyecto-somxarxa-web.html` | Ficha de la web de SomXarxa (en producción) |
| `proyecto-myfiscogest.html` | Ficha de MyFiscoGest, gestión fiscal para autónomos (en producción) |
| `proyecto-tort.html` | Ficha de la web corporativa de TORT (en producción) |
| `proyecto-cosimulation.html` | Ficha de Cosimulation Deep Dive (en producción) |
| `proyecto-indicadors.html` | Ficha de Indicadors · Arran de terra (en producción) |
| `proyecto-kool.html` | Ficha de Kool |
| `proyecto-artwellness.html` | Ficha de ArtWellness |

## Estructura

```
assets/
  css/styles.css      sistema base (tokens, cabecera, tipografía, contacto, pie)
  css/home.css        estilos de Inicio y de las páginas de Proyectos, Trayectoria y fichas
  js/main.js          cabecera al hacer scroll, filtros de proyectos y "Ver todos"
  fonts/              Lora (titulares) y Poppins (texto) en local (+ licencias OFL)
  img/                capturas de proyectos y foto de Samuel
  cv-samuel-hernan.pdf  currículum descargable
```

## Identidad

- **Colores**: navy `#14264a`, azul eléctrico `#2468ff`, azul claro `#8fb0ff`,
  azul pálido `#eaf1ff` y blanco `#ffffff`.
- **Tipografías**: Lora para titulares (con los énfasis en azul, sin cursivas) y
  Poppins 400/500/600 para texto e interfaz.
- **Contacto**: degradado de luz azul que cae hasta el color del pie.
- **Movimiento**: solo transiciones de hover en las tarjetas de proyectos;
  se respeta `prefers-reduced-motion`.

## Dónde tocar

| Qué | Dónde |
| --- | --- |
| Email y enlaces de contacto | Busca `samuelhernanmoreno@gmail.com` en los HTML |
| CV descargable | Sustituye `assets/cv-samuel-hernan.pdf` |
| Foto de Samuel | `assets/img/foto.jpg` |
| Añadir un proyecto | Copia un `<a class="bento-card">` en `proyectos.html` (con `data-cat="apps"` o `"webs"`) y crea su ficha copiando una de las páginas `proyecto-*.html` |
| Capturas | `assets/img/` |
| Enlace "Ver la web" de una ficha | En `proyecto-*.html`, dentro de `.detail__actions` |
| Colores del inicio | `assets/css/styles.css` → `:root` |
| Colores de Proyectos y Trayectoria | `assets/css/home.css` → `.page-bento` |

Las tarjetas del listado muestran las 9 primeras y el botón "Ver todos los
proyectos" despliega el resto; los filtros (Todos · Apps · Webs) actúan al instante.
