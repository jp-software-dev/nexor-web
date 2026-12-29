<div align="center">

# 🦾 NEXOR Industrial

**Sitio web B2B de varias páginas para manufactura de precisión, automatización y robótica biónica.**
React, TypeScript, Vite y Tailwind CSS.

🌐 **Sitio en vivo:** [nexor-industrial-web.vercel.app](https://nexor-industrial-web.vercel.app)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## Recorrido del sitio

<img src="docs/recorrido.gif" alt="Recorrido en video de todo el sitio" width="100%">

<table>
<tr><td width="50%" valign="top"><img src="docs/inicio.jpg" alt="Inicio" width="100%"><br><sub>Inicio</sub></td><td width="50%" valign="top"><img src="docs/nosotros.jpg" alt="Nosotros" width="100%"><br><sub>Nosotros</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/soluciones.jpg" alt="Soluciones" width="100%"><br><sub>Soluciones</sub></td><td width="50%" valign="top"><img src="docs/proyectos.jpg" alt="Proyectos" width="100%"><br><sub>Proyectos</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/calidad.jpg" alt="Calidad" width="100%"><br><sub>Calidad</sub></td><td width="50%" valign="top"><img src="docs/contacto.jpg" alt="Contacto" width="100%"><br><sub>Contacto</sub></td></tr>
</table>

El pie enlaza a las redes sociales y el botón flotante abre WhatsApp.

## 📑 Contenido

- [Descripción general](#-descripción-general)
- [Páginas](#-páginas)
- [Funciones](#-funciones)
- [Tecnologías](#-tecnologías)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Ejecutarlo en local](#-ejecutarlo-en-local)
- [Personalización](#-personalización)
- [Ramas](#-ramas)
- [Datos reales pendientes](#-datos-reales-pendientes)
- [Despliegue](#-despliegue)

---

## 📖 Descripción general

Sitio corporativo de **NEXOR Industrial**, una empresa que ofrece manufactura de precisión, automatización industrial y robótica biónica (efectores robóticos y prótesis) a otras empresas. Presenta sus soluciones, especificaciones, casos de éxito y certificaciones, y convierte a las visitas en prospectos enviando las solicitudes de cotización directo al WhatsApp del equipo de ventas.

Es una aplicación de una sola página en React y TypeScript, compilada con Vite y con estilos de Tailwind CSS. Las páginas se manejan en el cliente con React Router y todo el contenido vive en archivos de datos tipados, para editarlo sin tocar los componentes.

---

## 🗂 Páginas

| Ruta | Página | Qué muestra |
| --- | --- | --- |
| `/` | Inicio | Portada con video, galería de producto con parallax, panel del software de control, ficha técnica con filtros, formulario de contacto, certificaciones, resumen de soluciones, por qué elegirnos, casos de éxito y llamado final a la acción. |
| `/soluciones` | Soluciones | Las 4 líneas de servicio: maquinado CNC, estructuras metálicas, automatización y mantenimiento, y herramentales. |
| `/soluciones/:slug` | Detalle de solución | Descripción, capacidades, industrias objetivo y proceso de trabajo en 5 pasos de cada servicio. |
| `/proyectos` | Proyectos | Casos de éxito por sector, con tipo de cliente, lo que se hizo y el resultado. |
| `/calidad` | Calidad | Certificaciones (ISO 9001, ISO 14001, control CMM) y valores de calidad. |
| `/nosotros` | Nosotros | Historia, misión, visión y valores de la empresa. |
| `/contacto` | Contacto | Formulario completo, dirección, horarios y mapa de Google. |

Las rutas desconocidas llevan al inicio. `/#especificaciones` abre el inicio en la ficha técnica.

---

## ✨ Funciones

- **Formularios de prospectos por WhatsApp:** el formulario del inicio y el de contacto redactan un mensaje con los datos y lo abren en WhatsApp con un enlace `wa.me`. No requiere backend ni base de datos. El de contacto permite elegir el servicio de interés.
- **Protección del formulario:** campo trampa oculto contra bots, teléfono que solo admite dígitos, validación de correo, eliminación de `<` y `>` en todos los campos antes de armar el mensaje y botones de envío deshabilitados hasta llenar lo obligatorio.
- **Botón flotante de WhatsApp:** de 70 px (60 px en teléfono), con doble latido, onda verde y la nube «¿Hablamos?».
- **Ficha técnica con filtros:** especificaciones agrupadas en pestañas Industrial, Clínica y Háptica.
- **Vista previa del software de control:** panel simulado con métricas y pequeñas gráficas en SVG.
- **Movimiento:** video de portada en bucle, imágenes con parallax (hook `useParallax` con `requestAnimationFrame`), aparición al desplazarse (componente `Reveal` con `IntersectionObserver`), títulos animados letra por letra y tarjetas con estilo de «vidrio líquido».
- **SEO por página:** el hook `useDocumentMeta` actualiza título, descripción, etiquetas Open Graph y Twitter y la URL canónica en cada ruta. `index.html` incluye datos estructurados JSON-LD (`Manufacturer`), además de `robots.txt` y `sitemap.xml`.
- **Navegación:** barra adaptable con menú móvil y regreso al inicio de la página en cada cambio de ruta.
- **Diseño adaptable:** clases de Tailwind pensadas primero para móvil; las pestañas de filtro se desplazan horizontalmente en pantallas chicas.

---

## 🛠 Tecnologías

| Capa | Herramientas |
| --- | --- |
| Interfaz | React 18, TypeScript |
| Rutas | React Router 7 |
| Estilos | Tailwind CSS 3, PostCSS, Autoprefixer y CSS propio para el efecto de vidrio |
| Iconos | Lucide React |
| Compilación | Vite 5 |
| Fuentes | Inter (Google Fonts) |
| Alojamiento | Vercel |

---

## 📁 Estructura del proyecto

```
nexor-web/
├── index.html              # Metaetiquetas base, JSON-LD y fuentes
├── public/
│   ├── assets/             # Favicon e imágenes
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _redirects          # Respaldo SPA para alojamientos tipo Netlify
├── src/
│   ├── main.tsx            # Punto de entrada y enrutador
│   ├── App.tsx             # Definición de rutas
│   ├── layouts/            # Disposición común (pie y botón de WhatsApp)
│   ├── pages/              # Un componente por ruta
│   ├── components/         # Secciones y piezas de interfaz (Hero, B2BLeadForm, TechSpecsSection…)
│   ├── data/               # Soluciones, casos de éxito, cifras y certificaciones
│   ├── hooks/              # useParallax, useDocumentMeta
│   ├── config/site.ts      # Datos de la empresa, WhatsApp y utilidades
│   └── index.css           # Capas de Tailwind y estilos propios
├── tailwind.config.js
├── vite.config.ts
└── vercel.json             # Reescritura SPA hacia index.html
```

---

## 🚀 Ejecutarlo en local

Requisitos: [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/jp-software-dev/nexor-web.git
cd nexor-web
npm install
npm run dev
```

Vite muestra la URL local (normalmente <http://localhost:5173>).

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga automática. |
| `npm run build` | Revisa tipos con `tsc` y compila en `dist/`. |
| `npm run preview` | Sirve la compilación de producción en local. |

---

## 🎨 Personalización

- **Datos de la empresa, WhatsApp, dirección, horarios y mapa:** `src/config/site.ts`.
- **Servicios, casos de éxito, cifras y certificaciones:** archivos de `src/data/`. Los servicios nuevos obtienen su página de detalle automáticamente mediante su `slug`.
- **SEO:** la llamada a `useDocumentMeta` al inicio de cada página, más las etiquetas base y el JSON-LD de `index.html`. El dominio aparece en `src/config/site.ts`, `index.html`, `public/robots.txt` y `public/sitemap.xml`; si cambia, actualízalo en los cuatro.

---

## 🌐 Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y producción. |
| `development` | Trabajo diario. Vercel genera una vista previa; se integra a `main` para publicar. |

---

## 📌 Datos reales pendientes

Estos siguen siendo de ejemplo y conviene reemplazarlos antes de usar el sitio comercialmente: correo de contacto (hoy muestra «tu correo aquí», en `src/config/site.ts`) y dirección (`src/config/site.ts` y el JSON-LD de `index.html`).

---

## 🚢 Despliegue

Desplegado en Vercel. `vercel.json` reescribe todas las rutas a `index.html` para que React Router atienda las visitas directas a páginas como `/contacto`. Comando de compilación: `npm run build`; carpeta de salida: `dist`.
