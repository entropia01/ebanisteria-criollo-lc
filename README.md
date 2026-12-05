# Ebanistería Criollo & LC — Sitio web

Sitio estático de **cinco páginas** para la ebanistería **Criollo & LC** (Florencia, Caquetá).
Hecho con HTML, CSS y JavaScript puro: no necesita instalación, compilación ni base de datos.

- Sitio en vivo: <https://entropia01.github.io/ebanisteria-criollo-lc/>
- Repositorio: `entropia01/ebanisteria-criollo-lc`
- Publicación: GitHub Pages, rama `main`, carpeta raíz.

---

## 1. Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Inicio: hero, marquesina, 3 proyectos destacados, 6 servicios, nosotros, 4 preguntas frecuentes y CTA. |
| `proyectos.html` | Galería de **26 fotos** con filtros por categoría y lightbox. |
| `servicios.html` | Detalle de las 6 líneas de trabajo, proceso y CTA. |
| `nosotros.html` | Historia desde 1966, valores y materiales. |
| `contacto.html` | Formulario que prepara el mensaje de WhatsApp, datos de contacto y preguntas frecuentes. |

Cada página repite el encabezado, el pie y el botón flotante de WhatsApp. **No hay includes
ni plantillas**: si cambias un enlace del menú o un dato de contacto, debes actualizarlo en
las cinco páginas.

---

## 2. Estructura de archivos

```
Ebanisteria-Criollo-LC-sitio/
├── index.html
├── proyectos.html
├── servicios.html
├── nosotros.html
├── contacto.html
├── css/
│   └── styles.css        Sistema visual completo (tema oscuro, responsive)
├── js/
│   └── main.js           Menú, filtros, lightbox, revelado y formulario
├── img/                  28 imágenes (26 proyectos + hero + taller) + logo-mark.png y apple-touch-icon.png
├── favicon.png
├── sitemap.xml
├── robots.txt
└── README.md
```

---

## 3. Datos de contacto

Se repiten en las cinco páginas y en el JSON-LD de `index.html`:

- **WhatsApp oficial:** `573202924900` → <https://api.whatsapp.com/send?phone=573202924900>
- **Teléfono / llamadas:** +57 312 4337639
- **Número visible de WhatsApp:** +57 320 2924900
- **Correo:** ebanocriollo@hotmail.com
- **Ubicación:** Km 2 vía Morelia, Florencia, Caquetá, Colombia
- **Facebook:** <https://www.facebook.com/profile.php?id=100089562463553>
- **Trayectoria:** desde 1966, más de 60 años.
- **Materiales:** maderas naturales y materiales sintéticos (sin especies ni marcas).

Para cambiar el número de WhatsApp, busca `573202924900` en los cinco HTML y en `js/main.js`
(constante `WA_NUMBER`). El teléfono de llamadas usa `tel:+573124337639` y el número visible
+57 312 4337639.

---

## 4. Cómo editar el contenido

### Textos y secciones
Todo el texto está en los HTML. No hay CMS ni archivos de datos.

### Menú y pie
El menú principal está en `<nav id="main-nav">`; el pie en `<footer class="site-footer">`.
La página activa se marca con `aria-current="page"`. Al crear una página nueva, actualiza
también `sitemap.xml` y los enlaces del pie.

### Proyectos y filtros
Cada foto es un `<button class="gallery-item">` con estos atributos:

```html
<button class="gallery-item reveal" type="button" data-lightbox
        data-cat="cocinas" data-quote="Cocina"
        data-quote-note="Me interesa cotizar una cocina similar."
        data-caption="Cocina a medida · Cocinas" aria-haspopup="dialog">
  <img src="img/cocina-1.jpg" alt="..." width="720" height="960" loading="lazy" decoding="async">
  ...
</button>
```

- `data-cat`: `cocinas`, `salas`, `alcobas`, `vestidores` o `escaleras`.
- `data-quote`: valor que se precarga en el campo **Tipo de proyecto** del formulario.
- `data-quote-note`: nota que se precarga en el formulario.
- `data-caption`: texto que aparece en el lightbox.

Al agregar o quitar fotos, actualiza:

1. Los contadores de los botones de filtro (`<span class="filter-count">`).
2. El texto «26 proyectos» del encabezado de `proyectos.html`.
3. El enlace «Ver los 26 proyectos» de `index.html`.
4. Declara siempre `width` y `height` reales de la imagen para evitar saltos de layout.

Los enlaces `proyectos.html#cocinas`, `#salas`, `#alcobas`, `#vestidores` y `#escaleras`
no apuntan a un `id` real: `js/main.js` lee el hash, activa el filtro y baja hasta la galería.

### Lightbox
El lightbox solo existe en `proyectos.html`. Al abrir una foto, el botón «Cotizar algo
similar» lleva a:

```
contacto.html?tipo=Cocina&nota=Me+interesa+cotizar+una+cocina+similar.#formulario
```

`js/main.js` lee `tipo` y `nota` y precarga el formulario.

### Formulario
El formulario **no envía datos a un servidor**: valida nombre y tipo, arma un mensaje y abre
WhatsApp con el texto listo. También ofrece «Copiar mensaje» como alternativa. No se guardan
datos en el sitio ni se usan cookies de analítica.

### Testimonios
El sitio no incluye reseñas ni testimonios inventados. Si el negocio reúne reseñas reales y
autorizadas, se pueden añadir como una sección nueva.

---

## 5. Catálogo de imágenes

| Categoría | Fotos | Archivos |
| --- | ---: | --- |
| Cocinas | 8 | `cocina-1`, `cocina-2`, `cocina-3`, `cocina-4`, `cocina-isla`, `cocina-isla-2`, `meson`, `cocina-blanca` |
| Salas y comedores | 10 | `sala-2`, `sala-tv-1`, `sala-tv-2`, `mesa-de-centro`, `comedor-1`, `comedor-2`, `comedor-3`, `estanteria-licorera`, `aparador-tallado`, `aparador-espejos` |
| Alcobas | 2 | `alcoba-1`, `alcoba-tocador` |
| Vestidores | 2 | `vestidor-integral`, `vestidor-abierto` |
| Escaleras y puertas | 4 | `escaleras-1`, `escaleras-2`, `escaleras-3`, `porton` |
| **Total** | **26** | |

Además: `hero-sala.jpg` (hero de inicio), `taller.jpg` (bloque «Nosotros» de inicio y página nosotros) y
`logo-mark.png` (símbolo del encabezado y el pie), `favicon.png` y `apple-touch-icon.png` (iconos del sitio).

Todas las imágenes están optimizadas para web. Las fotos originales en alta resolución se
conservan fuera del repositorio.

---

## 6. Ver el sitio en local

Abrir `index.html` con doble clic funciona, pero para probar rutas, filtros y formulario se
recomienda un servidor local:

```powershell
cd "C:\Users\fambe\Desktop\Ebanisteria-Criollo-LC-sitio"
python -m http.server 8000
```

Luego abre <http://127.0.0.1:8000/>. Las tipografías de Google Fonts y los enlaces de
WhatsApp requieren conexión a internet.

---

## 7. Publicación

El sitio se publica con GitHub Pages desde la rama `main` (carpeta raíz). Para actualizar:

```powershell
& "C:\Program Files\Git\cmd\git.exe" add .
& "C:\Program Files\Git\cmd\git.exe" commit -m "Describe el cambio"
& "C:\Program Files\Git\cmd\git.exe" push origin main
```

GitHub Pages reconstruye el sitio automáticamente. El estado se puede consultar con:

```powershell
& "C:\Program Files\GitHub CLI\gh.exe" api repos/entropia01/ebanisteria-criollo-lc/pages
```

---

## 8. Accesibilidad y rendimiento

- Enlace «Saltar al contenido» en todas las páginas.
- Menú móvil con `aria-expanded`, cierre con `Escape` y bloqueo de scroll.
- Filtros con `aria-pressed` y estado anunciado con `aria-live`.
- Lightbox con `<dialog>`, foco administrado y cierre con `Escape`.
- Formulario con etiquetas, `aria-required`, errores asociados y foco en el primer campo inválido.
- Imágenes con `alt`, `width`, `height` y `loading="lazy"` (el hero usa `fetchpriority="high"`).
- Respeto a `prefers-reduced-motion`: sin animaciones ni revelado si el usuario lo desactiva.
- Sin frameworks, sin build y sin dependencias de JavaScript.

---

## 9. Criterios editoriales

Para no publicar información inventada, el sitio **no incluye**:

- Precios ni rangos de precio.
- Horarios de atención.
- Condiciones de garantía.
- Reseñas o testimonios inventados.
- Especies de madera específicas por proyecto.

Las cifras publicadas se limitan a las confirmadas: **1966**, **+60 años** y **6 líneas de
trabajo**. Si el negocio confirma nuevos datos, se pueden añadir actualizando el HTML y el
JSON-LD de `index.html`.

---

## 10. Pruebas realizadas

- Validación W3C sin errores en las cinco páginas.
- Revisión de enlaces internos, imágenes y anclas.
- Layout en 320, 390, 768, 1024 y 1440 px: sin desbordes horizontales ni imágenes rotas.
- Filtros: 26 fotos, 8 cocinas, 10 salas, 2 alcobas, 2 vestidores y 4 escaleras.
- Lightbox: apertura, navegación, cierre, CTA con parámetros y retorno de foco.
- Formulario: validación, precarga desde URL, mensaje de WhatsApp y copia al portapapeles.
- Navegación móvil y de escritorio, año del pie y revelado progresivo.
