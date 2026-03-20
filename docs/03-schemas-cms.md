# Schemas de Colecciones para Payload CMS

> Anteriormente: `schemas-para-cms.md`

Este documento define todas las colecciones necesarias en Payload CMS para gestionar el contenido de los sitios y el sistema de formularios con pago.

## Colecciones del Sistema

Estas son gestionadas por Payload y/o el plugin de multi-tenancy.

### Tenants

| Campo | Tipo | Notas |
|:---|:---|:---|
| `name` | `text` | Nombre del cliente. Ej: "Raíz Sur" |
| `slug` | `text` | Identificador único. Ej: `raiz-sur` |
| `domain` | `text` | Dominio del sitio. Ej: `raizsur.org` |
| `siteUrl` | `text` | URL completa. Ej: `https://raizsur.org` |
| `deployWebhookUrl` | `text` | URL del deploy hook (Vercel/Netlify) |
| `logo` | `upload` | Logo del cliente (relación con Media) |

### Users

| Campo | Tipo | Notas |
|:---|:---|:---|
| `email` | `email` | Login del usuario |
| `password` | `text` | Hash automático por Payload |
| `name` | `text` | Nombre para mostrar |
| `role` | `select` | `superadmin`, `admin`, `editor` |
| `tenant` | `relationship` | Relación con Tenants (automático vía plugin) |

### Media

| Campo | Tipo | Notas |
|:---|:---|:---|
| `alt` | `text` | Texto alternativo (accesibilidad) |
| `caption` | `text` | Pie de foto (opcional) |
| `tenant` | `relationship` | Automático — aísla media por cliente |

Payload genera automáticamente: `url`, `filename`, `mimeType`, `width`, `height`, `filesize`.

Storage: S3/R2, organizado en carpetas por tenant slug (`/raiz-sur/`, `/cliente-b/`).

---

## Colecciones de Contenido

Todo lo que el cliente edita para su sitio web.

### Proyectos

Corresponde a la colección actual `proyectos` de Astro (`content.config.ts`).

| Campo | Tipo | Notas |
|:---|:---|:---|
| `title` | `text` | Requerido |
| `slug` | `text` | Auto-generado desde title, editable |
| `description` | `textarea` | Resumen corto para tarjetas |
| `longDescription` | `textarea` | Descripción extendida |
| `location` | `text` | Ej: "Tuxtla Gutiérrez, Chiapas" |
| `year` | `text` | Ej: "2025" o "2016-2019" |
| `status` | `select` | `activo`, `en-desarrollo`, `finalizado`, `en-reactivacion`, `fase-inicial` |
| `nodos` | `select` (multiple) | Ver lista completa abajo |
| `image` | `upload` | Imagen principal (relación con Media) |
| `gallery` | `array` → `upload` | Galería de imágenes adicionales (opcional) |
| `link` | `text` | URL externa (opcional) |
| `queBusca` | `array` → `text` | Lista de objetivos |
| `queActiva` | `array` → `text` | Lista de acciones/productos |
| `textoNarrativo` | `richText` | Texto con formato (opcional) |
| `recursosVinculados` | `array` → `text` | Lista de materiales (opcional) |
| `aliadas` | `text` | Colaboradores (opcional) |
| `llamadoFinal` | `text` | CTA final (opcional) |
| `tenant` | `relationship` | Automático vía plugin |

**Opciones de `nodos` (6 valores):**

| Valor | Etiqueta |
|:---|:---|
| `practicas-creativas` | #PrácticasCreativasYArtísticas |
| `vida-comunitaria` | #VidaComunitariaYCuidados |
| `politicas-culturales` | #PolíticasCulturalesYDerechosCulturales |
| `innovacion-tech` | #InnovaciónTecnológicaYCulturaDigital |
| `justicia-climatica` | #JusticiaClimáticaYEcologíasCulturales |
| `alimentacion-soberania` | #AlimentaciónTerritorioYSoberaníaAlimentaria |

### Convocatorias

| Campo | Tipo | Notas |
|:---|:---|:---|
| `title` | `text` | Nombre de la convocatoria |
| `slug` | `text` | Auto-generado |
| `description` | `textarea` | Descripción breve |
| `image` | `upload` | Imagen de la convocatoria |
| `externalLink` | `text` | Enlace al PDF o formulario externo |
| `deadline` | `date` | Fecha límite (opcional) |
| `status` | `select` | `abierta`, `cerrada`, `proxima` |
| `tenant` | `relationship` | Automático |

### Pages (Secciones del Sitio)

Gestiona el contenido de secciones como Hero, About, etc. Usa un modelo de **singleton por sección** o una colección con `pageType`.

| Campo | Tipo | Notas |
|:---|:---|:---|
| `pageType` | `select` | `hero`, `about`, `contact`, `resources` |
| `tenant` | `relationship` | Automático |
| `content` | `blocks` | Bloques de contenido (ver sub-schemas) |

#### Bloque: Hero

| Campo | Tipo |
|:---|:---|
| `title` | `text` |
| `subtitle` | `text` |
| `backgroundImage` | `upload` |
| `ctaText` | `text` |
| `ctaLink` | `text` |

#### Bloque: About

| Campo | Tipo |
|:---|:---|
| `heading` | `text` |
| `body` | `richText` |
| `photo` | `upload` |
| `personName` | `text` |
| `personRole` | `text` |

#### Bloque: Contact

| Campo | Tipo |
|:---|:---|
| `heading` | `text` |
| `whatsappNumber` | `text` |
| `whatsappMessage` | `text` |
| `email` | `email` |
| `socialLinks` | `array` → `{ platform: select, url: text }` |

#### Bloque: Resources

| Campo | Tipo |
|:---|:---|
| `heading` | `text` |
| `items` | `array` → `{ title: text, description: textarea, link: text, image: upload }` |

### SiteConfig (Global)

Configuración general del sitio por tenant. Se implementa como un **Payload Global** (singleton).

| Campo | Tipo | Notas |
|:---|:---|:---|
| `siteName` | `text` | "Raíz Sur" |
| `tagline` | `text` | Subtítulo o eslogan |
| `logo` | `upload` | Logo del sitio |
| `favicon` | `upload` | Favicon |
| `primaryColor` | `text` | Color principal (hex). Ej: `#C45A3C` |
| `secondaryColor` | `text` | Color secundario (hex) |
| `footerText` | `textarea` | Texto del footer |
| `analyticsId` | `text` | ID de Google Analytics (opcional) |
| `tenant` | `relationship` | Automático |

### Nodos / Pillars

Los nodos de impacto que se muestran en la sección Pillars del sitio.

| Campo | Tipo | Notas |
|:---|:---|:---|
| `name` | `text` | "Prácticas Creativas y Artísticas" |
| `slug` | `text` | `practicas-creativas` |
| `icon` | `upload` | SVG del ícono |
| `description` | `textarea` | Descripción breve |
| `order` | `number` | Orden de aparición |
| `tenant` | `relationship` | Automático |

---

## Colecciones de Formularios y Pagos

Detalladas en [04-formularios-y-pagos.md](./04-formularios-y-pagos.md).

### Productos (Cursos/Eventos/Productos)

| Campo | Tipo | Notas |
|:---|:---|:---|
| `title` | `text` | Nombre del curso/evento/producto |
| `slug` | `text` | Auto-generado |
| `type` | `select` | `curso`, `evento`, `producto` |
| `description` | `richText` | Descripción pública |
| `price` | `number` | Precio en centavos (50000 = $500.00 MXN) |
| `currency` | `select` | `MXN`, `USD` |
| `maxCapacity` | `number` | Límite de lugares (opcional) |
| `registrationDeadline` | `date` | Fecha límite (opcional) |
| `status` | `select` | `abierto`, `cerrado`, `agotado` |
| `formFields` | `array` | Campos dinámicos del formulario |
| `confirmationEmail` | `richText` | Template de email de confirmación |
| `image` | `upload` | Imagen principal |
| `tenant` | `relationship` | Automático |

### Registros (Inscripciones/Compras)

| Campo | Tipo | Notas |
|:---|:---|:---|
| `product` | `relationship` | Relación con Productos |
| `formData` | `json` | Datos del formulario (dinámico) |
| `email` | `email` | Email del comprador |
| `paymentStatus` | `select` | `pendiente`, `pagado`, `fallido`, `cancelado`, `reembolsado` |
| `paymentId` | `text` | ID de transacción en pasarela |
| `paymentMethod` | `text` | `tarjeta`, `oxxo`, `spei` |
| `amount` | `number` | Monto cobrado en centavos |
| `paidAt` | `date` | Fecha/hora del pago |
| `tenant` | `relationship` | Automático |

---

## Resumen de Colecciones

| Colección | Tipo | Multi-tenant | Notas |
|:---|:---|:---|:---|
| `tenants` | Sistema | N/A | Gestionada por plugin |
| `users` | Sistema | Sí | Auth built-in de Payload |
| `media` | Sistema | Sí | Archivos en S3/R2 |
| `proyectos` | Contenido | Sí | Portafolio del cliente |
| `convocatorias` | Contenido | Sí | Convocatorias abiertas |
| `pages` | Contenido | Sí | Secciones del sitio (blocks) |
| `nodos` | Contenido | Sí | Ejes/pilares temáticos |
| `siteConfig` | Global | Sí | Config general del sitio |
| `productos` | Pagos | Sí | Cursos/eventos/productos |
| `registros` | Pagos | Sí | Inscripciones y compras |
