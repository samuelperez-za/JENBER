# JENBER · Gestión Pública Inteligente SAS

Sitio web institucional (una sola página) para **Jenber Gestión Pública Inteligente SAS**.

## Estructura

```
.
├── index.html            # Todo el contenido del sitio
├── favicon.svg           # Ícono del navegador
├── assets/
│   ├── css/styles.css    # Paleta y estilos (tomados de las imágenes de IMG/)
│   └── js/main.js        # Menú móvil, acordeones, pestañas, formulario
├── IMG/                  # Capturas de referencia de la marca (no se publican)
└── README.md
```

## Ver el sitio

Abra `index.html` en el navegador (doble clic) o sirva la carpeta:

```bash
cd "/Users/samuelesteban/JENBER  WEB"
python3 -m http.server 8000
```

Luego visite `http://localhost:8000`.

## Secciones

1. **Inicio** — presentación y accesos directos.
2. **Nosotros** — gestión pública, contratación estatal, control institucional.
3. **Servicios** — 9 líneas con listas desplegables.
4. **SG-SST** — pestañas con las responsabilidades de cada rol (SG-SST, alturas, espacios confinados, transversales).
5. **Compromiso social** — bienestar animal.
6. **Contacto** — datos de la empresa y formulario.

## Formulario

No hay servidor: al enviar, el sitio abre el cliente de correo del usuario con el mensaje redactado y lo dirige a `jenbergestionpublicainteligent@gmail.com` (enlace `mailto:`).

Para recibir los mensajes directamente en una bandeja se puede conectar a un servicio como Formspree, Netlify Forms o un endpoint propio; el punto de integración está en `assets/js/main.js` (bloque «Formulario de contacto»).

## Datos de la empresa

- **Razón social:** JENBER Gestión Pública Inteligente SAS
- **NIT:** 902069878-9
- **Correo:** jenbergestionpublicainteligent@gmail.com
- **Dirección:** Barrio La Castilla · Calle 52 número 11 - 38
- **Representante legal:** Yenifer Osorio Gutiérrez — C.C. 1.096.034.847

## Personalización rápida

- **Colores:** variables al inicio de `assets/css/styles.css` (`--navy-900`, `--indigo`, etc.).
- **Tipografías:** Plus Jakarta Sans (texto) y Cormorant Garamond (marca), cargadas desde Google Fonts. Para uso sin conexión, descárguelas y sirva localmente.
- **Textos:** directamente en `index.html`.
- **Fotos:** las capturas de `IMG/` son referencia de diseño; no se usan como imágenes del sitio. Para incorporar fotografías, cree `assets/img/` y reemplace los bloques decorativos del hero.

## Publicación

El sitio es estático: puede subirse a Netlify, Vercel, GitHub Pages o cualquier hosting. Basta con publicar `index.html`, `favicon.svg` y la carpeta `assets/`.
