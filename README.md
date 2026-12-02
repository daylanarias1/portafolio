# Portafolio — Daylan Arias Masis

Sitio personal construido con [Astro](https://astro.build). Genera HTML estático, así que
buscadores y vistas previas de redes ven todo el contenido sin ejecutar JavaScript.

**En línea:** https://daylanarias1.github.io/portafolio/

---

## Primeros pasos

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor local en http://localhost:4321/portafolio/
npm run build    # genera el sitio en dist/
npm run preview  # revisa dist/ como quedará publicado
```

Necesitás Node 20 o superior.

---

## Antes de publicar: 4 cosas que cambiar

### 1. Tu foto
Reemplazá `src/assets/foto.png` por tu foto real, con el mismo nombre.
Astro la convierte sola a WebP en varios tamaños. Usá una imagen vertical
(proporción 4:5) de al menos 720 × 900 px.

### 2. Logos de formación
Poné estos archivos en `public/assets/img/`:

| Archivo | De quién |
|---|---|
| `logo-ucr.svg` | Universidad de Costa Rica |
| `logo-aws.svg` | AWS Educate |
| `logo-colegio.svg` | Colegio Omar Salazar Obando |

Si falta alguno, en su lugar aparecen las siglas (UCR, AWS, OSO) y el sitio
sigue funcionando bien.

### 3. Tu currículum
Guardá el PDF como `public/assets/cv.pdf`.

### 4. El formulario de contacto
Hoy el formulario abre la app de correo del visitante. Para recibir los
mensajes directo en tu bandeja:

1. Creá una cuenta gratis en [formspree.io](https://formspree.io).
2. Creá un formulario nuevo y copiá su código (algo como `xyzabcde`).
3. Pegalo en `src/data/site.ts`, en `formspreeId`.

---

## Dónde está cada cosa

```
src/
├─ data/
│  ├─ site.ts      → correo, teléfono, redes, Formspree
│  └─ content.ts   → proyectos, stack, certificaciones, formación
├─ i18n/
│  ├─ es.ts        → todos los textos en español
│  └─ en.ts        → todos los textos en inglés
├─ components/     → una sección por archivo
├─ layouts/        → Base.astro: metadatos, SEO, datos estructurados
├─ pages/
│  ├─ index.astro     → versión en español  (/portafolio/)
│  └─ en/index.astro  → versión en inglés   (/portafolio/en/)
├─ scripts/app.ts  → interactividad (menú, scroll, GitHub, formulario)
└─ styles/global.css
```

### Agregar un proyecto

1. En `src/data/content.ts`, añadí una entrada a `projects` con la clave `w7`.
2. En `src/i18n/es.ts` y `src/i18n/en.ts`, añadí sus textos:
   `w7t` (título), `w7r0` (rol y fechas), `w7s` (resumen),
   `w7p` (problema), `w7so` (solución), `w7r` (resultado).

No hay que tocar HTML: la sección se arma sola desde esos datos.

### Cambiar un texto
Buscá la frase en `src/i18n/es.ts` y editala. Acordate de ajustar también
`src/i18n/en.ts` para que las dos versiones digan lo mismo.

---

## Publicación automática

Cada `git push` a la rama `main` dispara el workflow de
`.github/workflows/deploy.yml`, que construye el sitio y lo publica.

**Configuración inicial, una sola vez:** en GitHub, entrá a
**Settings → Pages → Build and deployment** y en *Source* elegí
**GitHub Actions** (no "Deploy from a branch").

---

## SEO

- Dos URLs indexables, una por idioma, enlazadas entre sí con `hreflang`.
- `sitemap-index.xml` y `robots.txt` se generan en cada build.
- Datos estructurados de tipo `Person` y `FAQPage` en formato JSON-LD.
- Todo el contenido viene en el HTML, sin depender de JavaScript.

Cuando esté publicado, registrá el sitio en
[Google Search Console](https://search.google.com/search-console) y enviá
`https://daylanarias1.github.io/portafolio/sitemap-index.xml`.
