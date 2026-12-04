# JENBER · Gestión Pública Inteligente SAS

Sitio web corporativo construido en **React 19 + Vite**, con una dirección visual editorial y empresarial basada en la identidad de marca de las capturas de `IMG/`.

## Inicio rápido

```bash
cd "/Users/samuelesteban/JENBER  WEB"
npm install
npm run dev
```

Vite abrirá el sitio en `http://localhost:5173`.

### Producción

```bash
npm run build
npm run preview
```

El build queda en `dist/`. Para publicar en Netlify, Vercel o cualquier hosting estático:

- **Build command:** `npm run build`
- **Output directory:** `dist`

## Despliegue en Cloudflare

El repositorio está conectado a Cloudflare para publicar el sitio como estático:

- **Rama de producción:** `main`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** `22` (variable de entorno `NODE_VERSION` si la compilación falla por versión)

Cada push a `main` dispara una nueva compilación. La carpeta `dist/` no se versiona: Cloudflare la genera durante el build.

## Estructura

```
.
├── index.html                 # Documento base, SEO, fuentes y JSON-LD
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx                # Composición, revelado al scroll y preselección
│   ├── styles.css             # Sistema de diseño completo y responsive
│   ├── data/
│   │   └── site.js            # Datos de contacto, servicios, SG-SST, método
│   └── components/
│       ├── Header.jsx         # Barra de utilidades, navegación y menú móvil
│       ├── Hero.jsx           # Portada con parallax y panel corporativo
│       ├── Marquee.jsx
│       ├── About.jsx
│       ├── Services.jsx       # Índice de servicios expandible
│       ├── Method.jsx
│       ├── Sst.jsx            # Pestañas accesibles de SG-SST
│       ├── Social.jsx
│       ├── Contact.jsx        # Formulario con validación y preselección
│       ├── Footer.jsx
│       ├── Brand.jsx
│       └── SectionHeading.jsx
├── IMG/                       # Capturas de referencia de la marca
└── legacy-static/             # Versión anterior en HTML/CSS/JS (respaldo)
```

## Secciones

1. **Inicio** — propuesta de valor, credenciales y panel de perfil corporativo.
2. **La firma** — gestión pública, contratación estatal, control institucional, cifras y pilares.
3. **Servicios** — 9 líneas con detalle expandible y solicitud directa.
4. **Método** — diagnóstico, formulación, ejecución y seguimiento.
5. **SG-SST** — 5 frentes con 76 responsabilidades, navegables con teclado.
6. **Compromiso social** — bienestar animal, campañas y alianzas.
7. **Contacto** — datos, correo copiable y formulario.

## Funcionalidades destacadas

- Header fijo con barra de progreso, utilidades y navegación activa por sección.
- Menú móvil con bloqueo de scroll, foco atrapado y cierre con `Escape`.
- Hero con parallax de puntero, órbita animada y tarjetas flotantes.
- Marquesina infinita de capacidades y plataformas.
- Servicios tipo dossier: un panel abierto a la vez, con `aria-expanded` e `inert`.
- Pestañas SG-SST con navegación por flechas, `Home` y `End`.
- Preselección del servicio al solicitar desde una tarjeta, una pestaña SG-SST o el compromiso social; el sitio lleva al formulario, resalta la selección y mueve el foco al campo.
- Validación de formulario en línea, mensajes accesibles y copia del correo con fallback.
- Animaciones de entrada con `IntersectionObserver` y respeto por `prefers-reduced-motion`.

## Responsividad

- **Probado de 280 px a 2560 px** sin desbordamiento horizontal, incluso desactivando el recorte de `body`.
- **Plegables y móviles pequeños:** ajustes específicos desde 280 px (marca, contenedor, formulario y tipografía).
- **Móviles y tablets:** campos de formulario a 16 px para evitar el zoom automático de iOS; botones y controles táctiles de al menos 40–44 px.
- **Portátiles de poca altura** (≤ 840 px y ≤ 680 px): la portada reduce tipografía y espacios, oculta elementos decorativos y mantiene los CTA dentro del primer pantallazo.
- **Landscape:** menú móvil desplazable, contenido sin alturas fijas y secciones que crecen con el contenido.
- **Formulario:** placeholders cortos, `min-width: 0` en grid/flex y selects que no ensanchan la tarjeta.
- **Menú y navegación:** al pasar al layout de escritorio el menú móvil se cierra y libera el scroll.

Verificado en anchos de 280, 300, 320, 360, 390, 414, 480, 520, 600, 680, 721, 768, 820, 900, 1000, 1001, 1024, 1100, 1200, 1280, 1366, 1440, 1600, 1920 y 2560 px, además de ventanas de 390–620 px de alto.

## Formulario

El botón **Enviar solicitud** entrega el formulario directamente a
`jenbergestionpublicainteligent@gmail.com` mediante
[FormSubmit](https://formsubmit.co), sin abrir el cliente de correo y sin
necesidad de servidor propio.

- **Endpoint:** `site.formEndpoint` en `src/data/site.js`
  (`https://formsubmit.co/ajax/<correo>`).
- **Activación (una sola vez):** la primera vez que se envía el formulario,
  FormSubmit manda un correo de activación a la bandeja de destino. Hay que
  abrirlo y pulsar **Activate Form**; desde ese momento las solicitudes llegan
  normalmente. Mientras no se active, el formulario muestra un error.
- **Cambiar el destinatario:** actualice `contactEmail` en `src/data/site.js`.
  Si cambia el correo, repita la activación con el nuevo destino.
- **Respaldo:** si el envío directo falla (sin conexión, bloqueo del servicio,
  formulario sin activar), el formulario ofrece un enlace `mailto:` con los
  datos ya diligenciados.
- **Antispam:** campo trampa oculto + filtros de FormSubmit. También se puede
  añadir un captcha con `_captcha` en `handleSubmit`.
- **Punto de integración:** `src/components/Contact.jsx` (`handleSubmit`). Para
  usar otro proveedor (Formspree, Netlify Forms, EmailJS, endpoint propio),
  basta con cambiar `formEndpoint` y el formato del cuerpo del `POST`.

> FormSubmit es un servicio externo: los datos del formulario pasan por sus
> servidores antes de llegar al correo. Si se requiere un canal propio, se
> puede sustituir por una función serverless o por un endpoint de correo
> corporativo.

## Personalización

- **Contenido y datos:** `src/data/site.js`.
- **Colores, tipografía y espaciados:** variables al inicio de `src/styles.css`.
- **Tipografías:** Fraunces (titulares), Manrope (texto) y Cormorant Garamond (marca), desde Google Fonts.
- **Fotos:** las capturas de `IMG/` son referencia de diseño. Para incorporar fotografía propia, cree `src/assets/` y use los imports de Vite.

## Datos de la empresa

- **Razón social:** JENBER Gestión Pública Inteligente SAS
- **NIT:** 902069878-9
- **Correo:** jenbergestionpublicainteligent@gmail.com
- **Dirección:** Barrio La Castilla · Calle 52 número 11 - 38
- **Representante legal:** Yenifer Osorio Gutiérrez — C.C. 1.096.034.847

## Versión anterior

La primera versión estática quedó conservada en `legacy-static/` (HTML, CSS y JS sin build). Puede abrirse directamente o publicarse por separado.
