# Ebanistería Criollo & LC — Sitio web

Sitio de una sola página para la ebanistería **Criollo & LC** (Florencia, Caquetá).
Hecho con HTML, CSS y JavaScript puro. No necesita instalación, compilación ni servidor:
se abre con doble clic.

---

## 1. Cómo ver el sitio

1. Abre la carpeta `Ebanisteria-Criollo-LC-sitio`.
2. Haz doble clic en **`index.html`**.
3. Se abrirá en tu navegador (Chrome, Edge, Firefox…).

> Para que carguen las tipografías de Google Fonts y los enlaces de WhatsApp hace falta
> conexión a internet. El sitio no usa mapa incrustado ni servicios de analítica.

### Ver el sitio en el celular (opcional)
Publica el sitio (ver sección 9) y abre el enlace desde el celular.

---

## 2. Estructura de archivos

```
Ebanisteria-Criollo-LC-sitio/
├── index.html          → contenido y secciones
├── css/
│   └── styles.css      → colores, tipografía y diseño responsive
├── js/
│   └── main.js         → menú, scrollspy, galería y formulario
├── img/
│   ├── hero-sala.jpg            → foto del hero
│   ├── cocina-*.jpg, sala-*.jpg, …  → fotos de las colecciones
│   └── taller.jpg               → foto de Nosotros
├── favicon.svg         → icono de la pestaña
└── README.md           → esta guía
```

Todo el texto y las imágenes se cambian editando `index.html` con cualquier editor
(Bloc de notas, Visual Studio Code, Notepad++, etc.).

---

## 3. Estado actual y datos pendientes

Esta versión prioriza la credibilidad. Por eso **no se publican** como si fueran datos
confirmados:

- Precios ni etiquetas como «más vendido» o «nuevo».
- Horarios de atención.
- Condiciones de garantía.
- Reseñas o testimonios de clientes.
- Especie de madera de cada proyecto.
- Dirección exacta del taller o modalidad de visita.

La sección de **Testimonios** sigue en el código, pero está oculta con el atributo
`hidden`. No se debe publicar con los nombres de ejemplo.

### Datos que conviene confirmar con el negocio

1. Vigencia del número de WhatsApp y función de cualquier número secundario.
2. Dirección exacta o modalidad de atención: visita con cita, entrega o solo WhatsApp.
3. Horarios reales.
4. Precios vigentes y qué incluye cada uno.
5. Alcance de la garantía por escrito.
6. Reseñas reales y autorización para publicarlas.
7. Especie de madera de cada proyecto. **No se deduce de una fotografía.**
8. Dominio definitivo y existencia de un Perfil de Empresa en Google.

Mientras un dato no esté confirmado, es mejor no mostrarlo que completarlo con una
suposición.

---

## 4. Cambiar el número de WhatsApp y el teléfono

El número aparece varias veces en `index.html` y una vez en `js/main.js`. Busca y
reemplaza **todo**:

| Dónde | Valor actual |
|---|---|
| Enlaces de WhatsApp (`api.whatsapp.com`) | `573202924900` |
| Enlace del teléfono (`tel:`) | `+573202924900` |
| Texto visible | `+57 320 2924900` y `320 2924900` |
| Formulario (`js/main.js`) | `const WA_NUMBER = "573202924900";` |

Pasos:

1. Abre `index.html`.
2. Usa **Ctrl + H** (Buscar y reemplazar).
3. Reemplaza `573202924900` por el número **sin espacios, sin + y con indicativo de país**.
   Ejemplo: si el número es 300 123 4567 → `573001234567`.
4. Haz lo mismo con el texto visible `320 2924900`.
5. Abre `js/main.js` y actualiza `WA_NUMBER` con el mismo número.

El mensaje prellenado está en los enlaces:

```
https://api.whatsapp.com/send?phone=573202924900&text=Hola%2C%20quiero%20cotizar%20un%20mueble.
```

Si cambias el texto del mensaje, escríbelo codificado (los espacios son `%20`, las comas
`%2C`). También puedes usar una herramienta como *URL Encoder*.

> Usamos `api.whatsapp.com` en lugar de `wa.me` porque algunos proveedores de internet
> colombianos (por ejemplo Emtel, con su filtro «Internet Sano») bloquean `wa.me` y muestran
> una página de error de certificado. `api.whatsapp.com` abre el mismo chat y no está bloqueado.

---

## 5. Cambiar nombre, correo, ciudad y redes

Busca estos textos dentro de `index.html` y edítalos:

- Nombre: `Ebanistería Criollo & LC` y `Criollo & LC`
- Correo: `ebanocriollo@hotmail.com` (aparece en contacto, footer y formulario)
- Ciudad: `Florencia, Caquetá, Colombia`
- Facebook: `https://www.facebook.com/profile.php?id=100089562463553`

También actualiza los datos de negocio para Google (SEO) al inicio del archivo, dentro de:

```html
<script type="application/ld+json"> … </script>
```

Allí están `name`, `telephone`, `email`, `address`, `areaServed` y `sameAs`.

> No agregues `streetAddress`, `openingHoursSpecification`, `priceRange` ni garantías si
> no están confirmados. El marcado estructurado debe coincidir con lo que se ve en la página.

### Dominio y metadatos sociales

El sitio ya está publicado en GitHub Pages: `https://entropia01.github.io/ebanisteria-criollo-lc/`.
`canonical`, `og:url` y `og:image` apuntan a esa URL. Si compras un dominio propio:

1. Cambia `canonical` y `og:url` por la URL definitiva.
2. Cambia `og:image` por una URL absoluta en el dominio definitivo.
3. Revisa que la imagen social tenga buen recorte y pese poco.
4. Actualiza cualquier enlace público que comparta la URL de GitHub Pages.

No inventes una dirección para completar el marcado. Si el taller atiende por visita
coordinada, indícalo con esas palabras y comparte la ubicación por WhatsApp.

---

## 6. Editar el contenido

Cada sección tiene comentarios como `<!-- ===== Colecciones ===== -->`.
Busca el texto que quieres cambiar y edítalo directamente.

### Hero
- Título principal: `Muebles a la medida, hechos para quedarse.`
- Imagen: `img/hero-sala.jpg`, una mesa de centro junto a sillas clásicas en tonos rosa y blanco.
- Acciones: cotizar (lleva al formulario) y ver las colecciones.

### Colecciones
Una sola sección `#colecciones` reúne todas las fotos. Arriba están los filtros por tipo de
espacio (Todas, Cocinas, Salas y comedores, Alcobas, Vestidores, Escaleras y puertas) y debajo
una rejilla de 27 fotos ampliables.

Cada foto es un botón con estos atributos:

```html
<button class="gallery-item" type="button" data-lightbox
        data-cat="cocinas"
        data-quote="Cocina"
        data-quote-note="Me interesa cotizar una cocina similar."
        data-caption="Cocina a medida · Cocinas">
```

- `data-cat` decide en qué filtro aparece. Valores posibles: `cocinas`, `salas`, `alcobas`,
  `vestidores`, `escaleras`.
- `data-caption` es el texto que se ve al ampliar la foto.
- `data-quote` y `data-quote-note` precargan el formulario cuando alguien pulsa
  **Cotizar algo similar** dentro de la foto ampliada.

Los contadores de los filtros están escritos en el HTML. Si agregas o quitas fotos, actualiza
el número visible y el total de «Todas».

El filtro se refleja en la dirección (`#colecciones/cocinas`), así puedes compartir un enlace
que abra directamente una colección.

Las flechas del teclado cambian de foto dentro del filtro activo y `Esc` cierra la ampliación.

No afirmes una especie de madera, una ubicación, una fecha no confirmada ni una restauración
si no está confirmada. Describe solo lo visible. No se muestran precios ni etiquetas como
«más vendido». La trayectoria desde 1966 sí está confirmada por el negocio.

### Proceso
Cuatro pasos: conversar, diseñar, fabricar e instalar. La cotización debe detallar el alcance,
los materiales y las condiciones del trabajo.

### Nosotros
Incluye la presentación del taller, la imagen `taller.jpg` (la máquina del taller), los
materiales y una nota para escribir sobre restauración o mantenimiento. El texto destaca la
trayectoria desde 1966 y la reputación por calidad, detalle y durabilidad (dato aportado por
el negocio).

Los materiales se agrupan en dos bloques:
- **Maderas naturales**
- **Materiales sintéticos**

No se nombran especies concretas. Los materiales se presentan como opciones que se definen
con el cliente, no como el material confirmado de cada foto.

### Testimonios (ocultos)
La sección `#testimonios` tiene el atributo `hidden`. Los nombres `Carolina M.`,
`Andrés R.` y `Lucía G.` son ejemplos y **no deben publicarse como reseñas reales**.

Para activarla cuando tengas reseñas verificables y autorizadas:

1. Reemplaza los tres comentarios y sus nombres por reseñas reales.
2. Elimina el atributo `hidden` de `<section class="section testimonials-section" id="testimonios" hidden>`.
3. Revisa que el CSS de testimonios siga presente en `css/styles.css`.
4. Prueba la sección en móvil y escritorio.

Si aún no hay reseñas, déjala oculta. No inventes clientes, fechas ni resultados.

### Precios, horarios y garantía
No se muestran porque no están confirmados. Si el negocio los valida:

- Explica qué incluye cada precio y qué variables lo modifican.
- Indica los horarios reales y si la atención es con cita.
- Redacta el alcance de la garantía por escrito y evita prometer plazos que no se puedan cumplir.

---

## 7. Cambiar las imágenes

Las fotos están en la carpeta `img/`.

### Opción fácil (mismo nombre)
1. Prepara tu foto.
2. Renómbrala igual que la que quieres reemplazar, por ejemplo `foto-a.jpg`.
3. Cópiala dentro de `img/` y confirma que se sobrescriba.

### Opción con otro nombre
Cambia la ruta en `index.html`. Ejemplo:

```html
<img src="img/cocina-1.jpg" alt="Descripción de la foto" …>
```

### Inventario actual

| Archivo | Contenido visible | Filtro |
|---|---|---|
| `hero-sala.jpg` | Mesa de centro y sillas clásicas rosa y blanco | Hero |
| `cocina-1.jpg` … `cocina-4.jpg` | Cocinas a medida | Cocinas |
| `cocina-isla.jpg`, `cocina-isla-2.jpg` | Cocinas con isla | Cocinas |
| `meson.jpg` | Mesón a medida | Cocinas |
| `cocina-blanca.jpg` | Cocina de gabinetes blancos | Cocinas |
| `cocina-oscura.jpg` | Cocina de gabinetes oscuros | Cocinas |
| `sala-2.jpg` | Sala | Salas y comedores |
| `sala-tv-1.jpg`, `sala-tv-2.jpg` | Salas con mueble de TV | Salas y comedores |
| `mesa-de-centro.jpg` | Mesita de centro | Salas y comedores |
| `comedor-1.jpg` … `comedor-3.jpg` | Comedores a medida | Salas y comedores |
| `estanteria-licorera.jpg` | Estantería licorera | Salas y comedores |
| `aparador-tallado.jpg` | Aparador con talla y herrajes | Salas y comedores |
| `aparador-espejos.jpg` | Aparador con espejos | Salas y comedores |
| `alcoba-1.jpg` | Alcoba a medida | Alcobas |
| `alcoba-tocador.jpg` | Alcoba con tocador iluminado | Alcobas |
| `vestidor-integral.jpg` | Vestidor integral | Vestidores |
| `vestidor-abierto.jpg` | Vestidor abierto | Vestidores |
| `escaleras-1.jpg` … `escaleras-3.jpg` | Escaleras en madera | Escaleras y puertas |
| `porton.jpg` | Portón en madera | Escaleras y puertas |
| `taller.jpg` | Máquina del taller | Nosotros |

Todas las fotos de `img/` están en uso. Las originales siguen en la carpeta
`fotosebanisteria` como respaldo.

No atribuyas una especie de madera a una foto si no está confirmada. Tampoco presentes dos
imágenes como un antes y un después sin evidencia.

### Tamaños recomendados
- **Hero:** 1920 × 1440 px o similar (horizontal).
- **Colecciones:** 1400 px de ancho máximo; vertical u horizontal.
- **Nosotros:** 900 × 1600 px (vertical; en pantalla se recorta a 4:5).
- **Ampliación:** se usa el mismo archivo, así que conviene que no baje de 900 px de ancho.

Consejos:

- Usa formato JPG y procura que cada foto pese **menos de 300 KB**.
- No cambies los atributos `width` y `height` si mantienes la misma proporción; si cambias
  la proporción, actualízalos.
- El texto `alt` describe la foto para Google y para personas con lectores de pantalla.
  Cambia también ese texto cuando cambies la imagen.
- Si más adelante añades variantes `srcset`, recuerda que la galería usa la imagen visible.
  Reserva una versión de alta resolución para la ampliación.

---

## 8. Cambiar colores y tipografía

Abre `css/styles.css` y edita las variables al inicio del archivo:

```css
:root {
  --paper: #f7f4ef;    /* fondo principal */
  --paper-2: #efeae3;  /* fondo alterno */
  --ink: #1f1b17;      /* texto */
  --ink-soft: #5f564c; /* texto secundario */
  --accent: #a65a38;   /* terracota */
  --accent-strong: #9c5433; /* terracota oscura para enlaces sobre fondos claros */
  --dark: #211c18;     /* footer y testimonios */
  --green: #25d366;    /* WhatsApp flotante */
}
```

Tipografías: se cargan desde Google Fonts en el `<head>` de `index.html`
(**Fraunces** para títulos e **Inter** para el cuerpo). Si quieres cambiarlas, actualiza el
enlace de Google Fonts y las variables `--font-display` y `--font-body` en el CSS.

---

## 9. Publicar el sitio

### GitHub Pages (publicación actual)
El sitio se publica desde el repositorio `entropia01/ebanisteria-criollo-lc`:

- **URL en vivo:** <https://entropia01.github.io/ebanisteria-criollo-lc/>
- **Repositorio:** <https://github.com/entropia01/ebanisteria-criollo-lc>
- **Fuente:** rama `main`, carpeta raíz (`/`).

Para publicar cambios:

```powershell
cd "C:\Users\fambe\Desktop\Ebanisteria-Criollo-LC-sitio"
git add .
git commit -m "Describe el cambio"
git push
```

GitHub Pages vuelve a compilar y publicar automáticamente.

### Otras opciones
- **Netlify Drop:** arrastra la carpeta o el ZIP en <https://app.netlify.com/drop>.
- **Vercel:** importa la carpeta del proyecto.
- **Hosting tradicional:** sube `index.html`, `css/`, `js/`, `img/` y `favicon.svg` a la
  carpeta pública (`public_html` o `www`).

> No se necesita base de datos. El formulario no envía datos a este sitio: prepara un
> mensaje y abre WhatsApp para que la persona lo envíe desde su cuenta.

### Después de publicar
- Abre el enlace en el celular y en el computador.
- Prueba todos los enlaces de WhatsApp, teléfono y correo.
- Revisa la consola del navegador.
- Comprueba que las siete fotos carguen.
- Prueba el formulario con y sin JavaScript.
- Actualiza la canónica y `og:image` cuando tengas dominio definitivo.

---

## 10. Accesibilidad y navegación con teclado

- `Tab` recorre enlaces, botones y campos.
- El menú móvil se abre con el botón y se cierra con `Esc`.
- En la galería: `Esc` cierra, `←` y `→` cambian de foto.
- El formulario muestra errores con texto y `aria-invalid`; el foco se mueve al primer
  campo con error.
- El enlace «Saltar al contenido» lleva al contenido principal.
- Los efectos de aparición solo se activan si JavaScript se ejecuta; si falla, el contenido
  sigue visible.
- El sitio respeta `prefers-reduced-motion`.
- Sin JavaScript, el formulario se oculta y aparece una nota con enlaces directos a WhatsApp, teléfono y correo.

Haz pruebas reales antes de afirmar conformidad con WCAG: teclado, zoom al 200 %, pantallas
estrechas, lector de pantalla y navegación móvil.

---

## 11. Créditos y notas

- Diseño y código originales para Ebanistería Criollo & LC.
- Fotografías de la página de Facebook de la empresa; se pueden reemplazar por originales
  autorizados.
- La página no guarda datos: el formulario solo prepara el mensaje de WhatsApp.
- No se usa framework, gestor de contenidos ni analítica.
- Mantén el contenido en español y revisa los textos antes de publicar.
