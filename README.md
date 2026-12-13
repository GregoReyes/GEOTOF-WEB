# Sitio web de GeoTOF

Sitio estático (HTML + CSS, un JavaScript mínimo para el menú en celular). No necesita compilación ni dependencias: se publica tal cual con GitHub Pages.

## Contenido
| Ruta | Qué es |
|---|---|
| `index.html` | Página principal: inicio, servicios, recorridos 360, cómo trabajamos, venta de drones y contacto |
| `privacidad.html` | Aviso de privacidad breve |
| `404.html` | Página de “no encontrada” (autocontenida) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Iconos con la “G” de la firma |
| `assets/css/estilos.css` | Estilos |
| `assets/js/menu.js` | Menú desplegable en celular |
| `assets/fuentes/` | Montserrat (licencia SIL OFL en `LICENSE-OFL.txt`) |
| `assets/marca/` | Firma temporal “GeoTOF” (SVG) |
| `assets/img/` | Ilustraciones propias, fotos de campo optimizadas e imagen para compartir (`og-geotof.jpg`) |
| `assets/equipos/` | Lugar para fotos oficiales de drones, si se autorizan (ver su README) |
| `.nojekyll` | Indica a GitHub Pages que publique los archivos sin procesarlos |

## Publicar en GitHub Pages
1. Copia **todo el contenido de esta carpeta** (incluido `.nojekyll`) a la raíz del repositorio `geotof-web`, de modo que `index.html` quede en la raíz.
2. Haz commit y push a la rama `main`.
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. En uno o dos minutos el sitio queda en `https://<usuario>.github.io/geotof-web/` (la dirección aparece en la misma pantalla de Pages).
5. Revisa en el celular: menú, botones de WhatsApp, enlace del recorrido 360 y página 404 (abre una dirección inventada, por ejemplo `.../geotof-web/prueba`).

### Imagen al compartir (Open Graph)
En `index.html`, las etiquetas `og:url` y `og:image` usan `https://geotof.com/`. Si la dirección final es otra (u obtienes dominio propio), cámbiala en esas dos líneas. Para comprobar la vista previa, pega la URL en un chat de WhatsApp o en el depurador de Facebook.

### Dominio propio (más adelante)
Aún no hay dominio, por eso no hay archivo `CNAME`. Cuando lo haya: Settings → Pages → Custom domain, configura el DNS según la guía de GitHub y actualiza `og:url` y `og:image`.

## Cambiar la firma temporal por el logo H1
La firma temporal vale hasta el lanzamiento del H1. Cada lugar donde aparece lleva el comentario `FIRMA TEMPORAL`:
1. Copia a `assets/marca/` los SVG del H1 (en el repositorio de trabajo, `marketing/recursos/logo-H1/svg/`): la versión negativa transparente para fondos oscuros.
2. En `index.html` y `privacidad.html`, cambia `geotof-firma-blanca.svg` y `geotof-firma-eslogan-blanca.svg` por el archivo del H1 y ajusta `width`/`height` a su proporción. En el inicio, quita el `<span class="lema">` si el logo ya trae el eslogan (deja el texto “Ingeniería de precisión” en `alt`).
3. Favicon: sustituye `favicon.svg`, `favicon-32.png` y `apple-touch-icon.png` por el monograma “G” del H1 (`logo-H1/monograma/`).
4. Imagen para compartir: vuelve a generar `assets/img/og-geotof.jpg` con la fuente del repositorio de trabajo (`marketing/borradores/2026-12-13_pagina-web/fuente/og.html` y `render.js`) cambiando la firma.
5. `404.html` usa la palabra “GeoTOF” en texto: cámbiala por una imagen del logo si se desea.

## Cambios frecuentes
- **Segundo recorrido 360 (interiores):** en `index.html` busca `SEGUNDO EJEMPLO`, quita los comentarios y pon la URL.
- **Número de WhatsApp:** aparece en los enlaces `https://wa.me/524523068820?text=...`. Si cambia, reemplázalo en todos los archivos `.html`.
- **Fotos nuevas:** optimízalas a unos 720–1000 px de ancho, menos de 300 KB, y revisa que no se lean modelos de equipo, datos de vuelo ni datos de clientes.

## Qué NO debe ir en este repositorio
Es público: nada de cotizaciones, prospectos, finanzas, datos fiscales ni documentos de clientes.

## Dominio propio

El sitio usa **geotof.com** (archivo `CNAME`). DNS en Namecheap (Advanced DNS): 4 registros A `@` → 185.199.108.153 / .109.153 / .110.153 / .111.153 y CNAME `www` → gregoreyes.github.io. En Settings → Pages: Custom domain `geotof.com` y «Enforce HTTPS» activado.
