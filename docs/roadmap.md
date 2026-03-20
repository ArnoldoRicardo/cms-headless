# Roadmap — CMS Headless (Payload CMS 3.x)

> Plan de implementacion para el CMS multi-tenant basado en Payload CMS 3.x con PostgreSQL, S3/R2 y frontends Astro.
>
> Fecha de creacion: 2026-03-20

---

## Fase 0: Setup del proyecto

**Objetivo:** Tener el monorepo funcional con Payload CMS corriendo localmente contra una base de datos PostgreSQL.

### Tareas

- [ ] **Inicializar monorepo con pnpm workspaces**
  - Crear `pnpm-workspace.yaml` con los packages: `packages/cms`, y eventualmente `packages/site-raizsur`
  - Configurar `package.json` raiz con scripts globales (`dev`, `build`, `lint`)
  - Estructura de carpetas:
    ```
    cms-headless/
    ├── docs/
    ├── packages/
    │   └── cms/          # Payload CMS (Next.js)
    ├── docker-compose.yml
    ├── pnpm-workspace.yaml
    ├── package.json
    ├── .gitignore
    ├── .env.example
    └── tsconfig.json
    ```

- [ ] **Crear app Payload CMS 3.x**
  - Usar `create-payload-app` con template `blank` y adaptador `@payloadcms/db-postgres`
  - Payload 3.x corre sobre Next.js — el panel admin y la API REST/GraphQL comparten el mismo proceso Node.js
  - Verificar que el proyecto arranca sin errores en `http://localhost:3000`

- [ ] **Configurar Docker Compose para PostgreSQL 16**
  - Servicio `postgres` con volumen persistente para datos
  - Puerto expuesto `5432` para desarrollo local
  - Variables de entorno: `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
  - Ejemplo:
    ```yaml
    services:
      postgres:
        image: postgres:16-alpine
        ports:
          - "5432:5432"
        environment:
          POSTGRES_DB: cms
          POSTGRES_USER: cms
          POSTGRES_PASSWORD: cms_dev
        volumes:
          - pgdata:/var/lib/postgresql/data
    volumes:
      pgdata:
    ```

- [ ] **Configurar variables de entorno**
  - Crear `.env.example` con todas las variables necesarias:
    - `DATABASE_URI` — conexion a PostgreSQL
    - `PAYLOAD_SECRET` — secreto para JWT y encriptacion
    - `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_ENDPOINT`, `S3_REGION` — storage de media
    - `PAYLOAD_PUBLIC_SERVER_URL` — URL publica del CMS
  - Crear `.env` local (agregado a `.gitignore`)

- [ ] **Pinear versiones exactas de Payload**
  - Payload se actualiza muy frecuentemente y puede introducir breaking changes
  - Usar versiones exactas (sin `^` ni `~`) en `package.json` para todas las dependencias `@payloadcms/*`
  - Documentar la version base usada para referencia futura

- [ ] **Configurar herramientas de desarrollo**
  - TypeScript estricto (`strict: true` en `tsconfig.json`)
  - ESLint con config de Payload o config base de Next.js
  - `.gitignore` con: `node_modules`, `.env`, `.next`, `dist`, `pgdata`

### Criterio de completitud

Payload CMS arranca en `http://localhost:3000/admin` conectado a PostgreSQL local via Docker. Se puede crear el primer usuario superadmin desde el panel.

---

## Fase 1: Colecciones del sistema (Multi-tenancy, Auth, Media)

**Objetivo:** Configurar la infraestructura base del CMS: multi-tenancy, autenticacion con roles, y almacenamiento de media en S3/R2.

### Tareas

- [ ] **Instalar y configurar plugin multi-tenant**
  - Paquete: `@payloadcms/plugin-multi-tenant`
  - En `payload.config.ts`:
    ```typescript
    import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

    export default buildConfig({
      plugins: [
        multiTenantPlugin({
          tenantCollection: 'tenants',
          collections: [
            'proyectos',
            'productos',
            'registros',
            'pages',
            'convocatorias',
            'nodos',
            'media',
          ],
        }),
      ],
    })
    ```
  - El plugin crea automaticamente la coleccion `Tenants` y agrega un campo `tenant` a todas las colecciones listadas

- [ ] **Extender coleccion Tenants con campos adicionales**
  - Campos extra necesarios (ademas de los que crea el plugin):
    | Campo | Tipo | Descripcion |
    |:---|:---|:---|
    | `domain` | `text` | Dominio del sitio. Ej: `raizsur.org` |
    | `siteUrl` | `text` | URL completa. Ej: `https://raizsur.org` |
    | `deployWebhookUrl` | `text` | URL del deploy hook de Vercel/Netlify |
    | `logo` | `upload` | Logo del cliente (relacion con Media) |

- [ ] **Configurar coleccion Users con roles**
  - Tres roles: `superadmin`, `admin`, `editor`
  - Campos:
    | Campo | Tipo | Descripcion |
    |:---|:---|:---|
    | `name` | `text` | Nombre para mostrar |
    | `role` | `select` | `superadmin`, `admin`, `editor` |
    | `tenant` | `relationship` | Asignado automaticamente por el plugin |
  - Payload ya incluye `email` y `password` en la coleccion auth

- [ ] **Implementar Access Control por tenant y rol**
  - Logica de acceso:
    - `superadmin`: acceso total a todos los tenants y configuracion global
    - `admin`: acceso total dentro de su tenant (CRUD completo)
    - `editor`: puede crear y editar contenido de su tenant, pero NO puede borrar ni configurar
  - Ejemplo de access function:
    ```typescript
    const tenantAccess = ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'superadmin') return true
      return { tenant: { equals: user.tenant } }
    }

    const editorReadOnly = ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'superadmin' || user.role === 'admin') return true
      // Editor solo puede leer y crear, no borrar
      return false
    }
    ```
  - Aplicar estas funciones en cada coleccion multi-tenant: `access.read`, `access.create`, `access.update`, `access.delete`

- [ ] **Configurar coleccion Media con S3/R2**
  - Paquete: `@payloadcms/storage-s3`
  - Organizar archivos por tenant slug: `/raiz-sur/`, `/cliente-b/`, etc.
  - Campos adicionales en Media:
    | Campo | Tipo | Descripcion |
    |:---|:---|:---|
    | `alt` | `text` | Texto alternativo (accesibilidad) — requerido |
    | `caption` | `text` | Pie de foto (opcional) |
  - Payload genera automaticamente: `url`, `filename`, `mimeType`, `width`, `height`, `filesize`
  - Para desarrollo local: se puede usar MinIO como S3-compatible o almacenamiento local como fallback

- [ ] **Probar el flujo completo de multi-tenancy**
  - Crear un tenant de prueba desde el panel admin
  - Crear un usuario `admin` asignado a ese tenant
  - Verificar que al loguearse con ese usuario, solo ve contenido de su tenant
  - Verificar que la API REST filtra correctamente por tenant

### Criterio de completitud

Se pueden crear tenants, usuarios con roles diferenciados, y subir media. El filtrado por tenant funciona tanto en el admin panel como via API REST.

### Notas importantes

- Bug conocido: el admin UI de Payload tiene un bug con multi-tenant, pero la API funciona bien. Verificar el estado del bug al momento de implementar.
- Probar el S3 adapter temprano — hay reportes de lentitud con muchos archivos (issue #12366 del repo de Payload).

---

## Fase 2: Colecciones de contenido

**Objetivo:** Crear todas las colecciones que los clientes usaran para gestionar el contenido de sus sitios web.

### Tareas

- [ ] **Coleccion Proyectos**
  - Es la coleccion mas compleja del sistema. Campos:
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `title` | `text` | Requerido |
    | `slug` | `text` | Auto-generado desde title, editable. Usar hook `beforeValidate` |
    | `description` | `textarea` | Resumen corto para tarjetas |
    | `longDescription` | `textarea` | Descripcion extendida |
    | `location` | `text` | Ej: "Tuxtla Gutierrez, Chiapas" |
    | `year` | `text` | Ej: "2025" o "2016-2019" |
    | `status` | `select` | `activo`, `en-desarrollo`, `finalizado`, `en-reactivacion`, `fase-inicial` |
    | `nodos` | `relationship` (hasMany) | Relacion con coleccion Nodos |
    | `image` | `upload` | Imagen principal |
    | `gallery` | `array` de `upload` | Galeria de imagenes adicionales |
    | `link` | `text` | URL externa (opcional) |
    | `queBusca` | `array` de `text` | Lista de objetivos |
    | `queActiva` | `array` de `text` | Lista de acciones/productos |
    | `textoNarrativo` | `richText` | Texto con formato (editor Lexical de Payload) |
    | `recursosVinculados` | `array` de `text` | Lista de materiales |
    | `aliadas` | `text` | Colaboradores |
    | `llamadoFinal` | `text` | CTA final |
  - Activar versions con drafts y autosave:
    ```typescript
    versions: {
      drafts: {
        autosave: true,
      },
    },
    ```
  - Nota: los `nodos` en el schema original eran un `select` multiple con valores fijos. Se recomienda convertirlo a `relationship` con la coleccion Nodos para mayor flexibilidad.

- [ ] **Coleccion Nodos (Pilares tematicos)**
  - Campos:
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `name` | `text` | "Practicas Creativas y Artisticas" |
    | `slug` | `text` | `practicas-creativas` — auto-generado |
    | `icon` | `upload` | SVG del icono |
    | `description` | `textarea` | Descripcion breve |
    | `order` | `number` | Orden de aparicion en el sitio |
  - Usar `defaultSort: 'order'` en la coleccion
  - Estos 6 nodos se pre-cargan via seed y el cliente puede editarlos pero no deberia necesitar crear nuevos frecuentemente

- [ ] **Coleccion Convocatorias**
  - Campos:
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `title` | `text` | Nombre de la convocatoria |
    | `slug` | `text` | Auto-generado |
    | `description` | `textarea` | Descripcion breve |
    | `image` | `upload` | Imagen de la convocatoria |
    | `externalLink` | `text` | Enlace al PDF o formulario externo |
    | `deadline` | `date` | Fecha limite (opcional) |
    | `status` | `select` | `abierta`, `cerrada`, `proxima` |
  - Activar drafts

- [ ] **Coleccion Pages con sistema de Blocks**
  - Modelo: una coleccion con campo `pageType` (`hero`, `about`, `contact`, `resources`) y un campo `content` de tipo `blocks`
  - Definir 4 tipos de bloques:

  **Bloque Hero:**
  | Campo | Tipo |
  |:---|:---|
  | `title` | `text` |
  | `subtitle` | `text` |
  | `backgroundImage` | `upload` |
  | `ctaText` | `text` |
  | `ctaLink` | `text` |

  **Bloque About:**
  | Campo | Tipo |
  |:---|:---|
  | `heading` | `text` |
  | `body` | `richText` |
  | `quote` | `text` |
  | `photo` | `upload` |
  | `personName` | `text` |
  | `personRole` | `text` |
  | `personBio` | `textarea` |
  | `redesAlianzas` | `textarea` |

  **Bloque Contact:**
  | Campo | Tipo |
  |:---|:---|
  | `heading` | `text` |
  | `body` | `textarea` |
  | `whatsappNumber` | `text` |
  | `whatsappMessage` | `text` |
  | `email` | `email` |
  | `location` | `text` |
  | `socialLinks` | `array` de `{ platform: select, url: text }` |

  **Bloque Resources:**
  | Campo | Tipo |
  |:---|:---|
  | `heading` | `text` |
  | `description` | `textarea` |
  | `items` | `array` de `{ title, description, location, link, image, nodos }` |

  - Activar drafts en Pages

- [ ] **Global SiteConfig**
  - Se implementa como Payload Global (singleton por tenant):
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `siteName` | `text` | "Raiz Sur" |
    | `tagline` | `text` | Subtitulo o eslogan |
    | `logo` | `upload` | Logo del sitio |
    | `favicon` | `upload` | Favicon |
    | `primaryColor` | `text` | Color principal en hex. Ej: `#C45A3C` |
    | `secondaryColor` | `text` | Color secundario en hex |
    | `footerText` | `textarea` | Texto del footer |
    | `analyticsId` | `text` | ID de Google Analytics (opcional) |
  - Nota: los Globals en Payload no soportan multi-tenant de forma nativa con el plugin. Evaluar si conviene implementar SiteConfig como una coleccion normal con un registro unico por tenant en vez de un Global.

- [ ] **Implementar auto-generacion de slugs**
  - Crear un hook reutilizable `generateSlug` que se aplique en `beforeValidate` de Proyectos, Convocatorias, Nodos
  - El slug se genera desde el `title` usando una funcion de slugify (lowercase, sin acentos, guiones en vez de espacios)
  - El slug debe ser editable manualmente por el usuario

### Criterio de completitud

Todas las colecciones de contenido estan creadas y funcionales. Un usuario admin puede crear, editar y publicar proyectos, convocatorias, nodos, pages y site config desde el panel. Los drafts y autosave funcionan correctamente.

---

## Fase 3: Webhooks y hooks de rebuild

**Objetivo:** Cuando se publica contenido en el CMS, el frontend Astro correspondiente se reconstruye automaticamente.

### Tareas

- [ ] **Crear hook `triggerRebuild`**
  - Se ejecuta en `afterChange` de las colecciones de contenido: Proyectos, Convocatorias, Pages, Nodos, SiteConfig
  - Logica:
    1. Verificar que el documento fue publicado (no solo guardado como draft)
    2. Obtener el tenant asociado al documento
    3. Buscar el `deployWebhookUrl` del tenant
    4. Hacer un `POST` a esa URL para disparar el rebuild
  - Implementacion:
    ```typescript
    // hooks/triggerRebuild.ts
    import type { CollectionAfterChangeHook } from 'payload'

    export const triggerRebuild: CollectionAfterChangeHook = async ({
      doc,
      req,
      operation,
    }) => {
      // Solo disparar en publish, no en draft
      if (doc._status === 'draft') return doc

      const tenant = await req.payload.findByID({
        collection: 'tenants',
        id: doc.tenant,
      })

      if (tenant?.deployWebhookUrl) {
        try {
          await fetch(tenant.deployWebhookUrl, { method: 'POST' })
          req.payload.logger.info(
            `Rebuild triggered for tenant: ${tenant.slug}`
          )
        } catch (error) {
          req.payload.logger.error(
            `Failed to trigger rebuild for tenant: ${tenant.slug}`,
            error
          )
        }
      }

      return doc
    }
    ```

- [ ] **Aplicar el hook a todas las colecciones relevantes**
  - Proyectos, Convocatorias, Pages, Nodos
  - Para SiteConfig (si es Global): usar `afterChange` del Global
  - Considerar un pequeno debounce o rate limit para evitar multiples rebuilds en edicion rapida

- [ ] **Probar el flujo completo**
  - Configurar un deploy webhook de prueba (puede ser un endpoint en webhook.site o un log local)
  - Crear contenido en draft → verificar que NO se dispara rebuild
  - Publicar contenido → verificar que SI se dispara rebuild
  - Verificar los logs del CMS para confirmar el trigger

### Criterio de completitud

Al publicar cualquier contenido desde el panel admin, se dispara automaticamente un POST al webhook del tenant correspondiente. Los drafts no disparan rebuild.

---

## Fase 4: Seed data — Tenant "Raiz Sur"

**Objetivo:** Cargar toda la data del primer cliente (Raiz Sur) para tener un entorno funcional de pruebas y demostracion.

> Referencia completa de datos: [`seed-raiz-sur.md`](./seed-raiz-sur.md)

### Tareas

- [ ] **Crear script `seed.ts`**
  - Ubicacion: `packages/cms/src/seed.ts` (o `packages/cms/src/seed/index.ts` si se modulariza)
  - El script debe:
    1. Conectarse a Payload usando la API local (`payload.init()`)
    2. Verificar si ya existe data (para no duplicar en re-ejecucion)
    3. Crear datos en el orden correcto por dependencias

- [ ] **Orden de creacion de datos (por dependencias)**
  1. **Tenant** — "Raiz Sur" con slug `raiz-sur`, domain `raizsur.org`, siteUrl `https://raizsur.org`
  2. **Usuario admin** — Solmarena Torres Aguilar, rol `admin`, asignada al tenant `raiz-sur`
  3. **Media** — Subir los ~35 archivos (imagenes webp + iconos svg) al storage S3/R2, organizados bajo prefix `/raiz-sur/`
  4. **Nodos** — 6 registros (Vida comunitaria, Alimentacion, Justicia climatica, Innovacion tech, Practicas creativas, Politicas culturales) con iconos y descripciones
  5. **SiteConfig** — siteName "Raiz Sur", colores `#C45A3C` (terracotta) y `#2A5C5A` (teal), logo, favicon, footer
  6. **Pages** — 4 paginas con sus bloques: Hero, About, Contact, Resources
  7. **Convocatorias** — 1 registro: "Polinizadoras del Barrio"
  8. **Proyectos** — 6 registros completos: Grabado Vivo, Laboratorios para Habitar la Cultura, Metadatos, Polinizadoras del Barrio, Re:, Recetas al Vuelo

- [ ] **Registrar comando en package.json**
  ```json
  {
    "scripts": {
      "seed": "tsx src/seed.ts"
    }
  }
  ```
  - Ejecutable con: `pnpm --filter cms seed`

- [ ] **Migrar archivos media**
  - Los archivos estan actualmente en el frontend Astro en `public/images/`
  - El seed debe leer estos archivos y subirlos a Payload Media (que los envia a S3/R2)
  - Inventario: ~35 archivos distribuidos en:
    | Carpeta | Cantidad | Tipo |
    |:---|:---|:---|
    | `images/grabado-vivo/` | 6 | webp |
    | `images/habitar/` | 5 | webp |
    | `images/metadatos/` | 4 | webp |
    | `images/polinizadoras/` | 5 | webp |
    | `images/recetas/` | 1 | webp |
    | `images/convocatorias/` | 1 | webp |
    | `images/hero/` | 1 | webp |
    | `images/nodos/` | 6 | svg |
    | `images/` (raiz) | 2 | svg + webp |
    | `favicons` | 4 | svg + png |

- [ ] **Validar seed con re-ejecucion**
  - Ejecutar seed dos veces seguidas y verificar que no duplica datos
  - Verificar que todas las relaciones (proyecto → nodos, proyecto → media, pages → media) estan correctas
  - Verificar que el usuario admin puede loguearse y ver todo el contenido de su tenant

### Criterio de completitud

Despues de ejecutar `pnpm --filter cms seed`, el panel admin muestra: 1 tenant, 1 usuario admin, 6 nodos con iconos, 6 proyectos con imagenes y galerias, 1 convocatoria, 4 pages con bloques, y la configuracion del sitio. Todo filtrado correctamente bajo el tenant "Raiz Sur".

---

## Fase 5: Colecciones de formularios y pagos

**Objetivo:** Implementar el sistema de inscripciones/compras con pasarela de pago, permitiendo a los clientes crear cursos, eventos y productos con formularios dinamicos.

### Tareas

- [ ] **Coleccion Productos (Cursos/Eventos/Productos)**
  - Campos:
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `title` | `text` | Nombre del curso/evento/producto |
    | `slug` | `text` | Auto-generado |
    | `type` | `select` | `curso`, `evento`, `producto` |
    | `description` | `richText` | Descripcion publica |
    | `price` | `number` | Precio en centavos (50000 = $500.00 MXN) |
    | `currency` | `select` | `MXN`, `USD` |
    | `maxCapacity` | `number` | Limite de lugares (opcional) |
    | `registrationDeadline` | `date` | Fecha limite (opcional) |
    | `status` | `select` | `abierto`, `cerrado`, `agotado` |
    | `formFields` | `array` | Campos dinamicos del formulario de inscripcion |
    | `confirmationEmail` | `richText` | Template de email de confirmacion |
    | `image` | `upload` | Imagen principal |
  - El array `formFields` permite al admin definir el formulario de inscripcion: nombre, email, telefono, campos personalizados, etc.
  - Implementar validacion: cuando `registros` alcanza `maxCapacity`, el status cambia a `agotado` automaticamente

- [ ] **Coleccion Registros (Inscripciones/Compras)**
  - Campos:
    | Campo | Tipo | Notas |
    |:---|:---|:---|
    | `product` | `relationship` | Relacion con Productos |
    | `formData` | `json` | Datos del formulario (dinamico, estructura depende del producto) |
    | `email` | `email` | Email del comprador |
    | `paymentStatus` | `select` | `pendiente`, `pagado`, `fallido`, `cancelado`, `reembolsado` |
    | `paymentId` | `text` | ID de transaccion en pasarela |
    | `paymentMethod` | `text` | `tarjeta`, `oxxo`, `spei` |
    | `amount` | `number` | Monto cobrado en centavos |
    | `paidAt` | `date` | Fecha/hora del pago |
  - Los registros NO deben ser editables por el admin (solo lectura), excepto para superadmin
  - Access control: admin puede ver registros de su tenant, editor no tiene acceso a registros

- [ ] **Integrar pasarela de pagos**
  - Opcion principal: `@payloadcms/plugin-stripe` para Stripe
  - Stripe soporta metodos de pago mexicanos: tarjeta, OXXO, SPEI
  - Flujo de pago:
    1. Frontend envia datos del formulario a `POST /api/registros`
    2. Custom endpoint crea el registro con status `pendiente`
    3. Se crea un Stripe Payment Intent o Checkout Session
    4. El usuario completa el pago en Stripe
    5. Webhook de Stripe notifica al CMS → se actualiza `paymentStatus` a `pagado`
    6. Se envia email de confirmacion al comprador

- [ ] **Crear custom endpoint para inscripcion**
  - `POST /api/registros/inscribir`
  - Recibe: `productId`, `formData`, `email`
  - Valida: producto existe, no esta agotado, deadline no paso, formData es valido
  - Crea registro y retorna URL de pago de Stripe
  - Este endpoint es publico (no requiere auth de Payload) pero debe tener rate limiting

- [ ] **Configurar webhook de Stripe**
  - Endpoint: `POST /api/stripe/webhook`
  - Valida la firma del webhook con el secret de Stripe
  - Eventos a manejar:
    - `payment_intent.succeeded` → actualizar registro a `pagado`, enviar email
    - `payment_intent.payment_failed` → actualizar registro a `fallido`
  - Hook `afterChange` en Registros: cuando `paymentStatus` cambia a `pagado`, enviar email de confirmacion

### Criterio de completitud

Un visitante del sitio puede: ver un producto/curso, llenar el formulario de inscripcion, pagar con tarjeta/OXXO/SPEI, y recibir un email de confirmacion. El admin del tenant puede ver todos los registros y sus estados de pago.

---

## Fase 6: Integracion con frontend Astro

**Objetivo:** Conectar el frontend Astro del sitio de Raiz Sur con el CMS, consumiendo contenido via API REST en build time.

### Tareas

- [ ] **Crear content loader personalizado para Astro**
  - En vez de leer archivos markdown locales, Astro consume la API REST de Payload en build time
  - Crear un loader reutilizable:
    ```typescript
    // packages/site-raizsur/src/lib/payload.ts
    const fetchCollection = async (collection: string, params?: Record<string, string>) => {
      const url = new URL(`${PAYLOAD_API_URL}/api/${collection}`)
      if (params) {
        Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
      }
      const res = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${API_KEY}` },
      })
      if (!res.ok) throw new Error(`Failed to fetch ${collection}`)
      const data = await res.json()
      return data.docs
    }
    ```
  - Implementar loaders para cada coleccion en `content.config.ts`:
    - `proyectos` — con paginacion si hay muchos registros
    - `convocatorias`
    - `nodos`
    - `pages`
    - `siteConfig` (global)

- [ ] **Configurar API keys por tenant**
  - Payload permite crear API keys asociadas a usuarios
  - Crear un usuario tipo `api` por tenant con permisos de solo lectura
  - El frontend usa esta API key en la variable de entorno `PAYLOAD_API_KEY`
  - Payload filtra automaticamente el contenido por el tenant asociado a la API key

- [ ] **Implementar preview mode en Astro**
  - Endpoint de preview: `/api/preview?secret=xxx&slug=grabado-vivo&collection=proyectos`
  - El endpoint valida el secret, busca el draft en Payload, y renderiza la pagina sin publicar
  - Payload envia la URL de preview al editor cuando hace click en "Preview" en el admin panel
  - Requiere configurar `preview` en cada coleccion de Payload:
    ```typescript
    admin: {
      preview: (doc) => `${SITE_URL}/api/preview?secret=${PREVIEW_SECRET}&slug=${doc.slug}&collection=proyectos`,
    },
    ```

- [ ] **Configurar desarrollo local del frontend**
  - En desarrollo, el frontend apunta a `http://localhost:3000/api` (CMS local)
  - Variables de entorno:
    - `PAYLOAD_API_URL=http://localhost:3000` (dev) / `https://cms.pimineto.com` (prod)
    - `PAYLOAD_API_KEY=xxx`
    - `PREVIEW_SECRET=xxx`
  - Comando: `pnpm --filter site-raizsur dev` → `http://localhost:4321`

- [ ] **Probar ciclo completo de publicacion**
  1. Editar un proyecto en el panel admin (draft)
  2. Verificar que el preview funciona en Astro
  3. Publicar el proyecto
  4. Verificar que se dispara el webhook de rebuild
  5. Verificar que el sitio reconstruido muestra el contenido actualizado

- [ ] **Configurar deploy**
  - CMS: deploy en VPS con minimo 4GB RAM (recomendacion de la evaluacion)
  - Frontend Astro: deploy en Vercel/Netlify con build trigger via webhook
  - Base de datos: PostgreSQL en el mismo VPS o servicio gestionado
  - Media: Cloudflare R2 o AWS S3

### Criterio de completitud

El sitio raizsur.org se genera completamente desde el contenido del CMS. El ciclo editar → preview → publicar → rebuild funciona de punta a punta. El admin de Raiz Sur puede gestionar todo el contenido de su sitio sin tocar codigo.

---

## Fuera de scope v1

Estas funcionalidades estan documentadas pero no se implementan en la primera version. Se activaran cuando se necesiten.

| Funcionalidad | Referencia | Cuando implementar |
|:---|:---|:---|
| **i18n / multi-idioma** | [`05-i18n.md`](./05-i18n.md) | Cuando un cliente necesite su sitio en mas de un idioma. Payload lo soporta nativamente, solo hay que activar la config |
| **Preview mode avanzado en Astro** | [`02-cms-payload.md`](./02-cms-payload.md) | Se puede hacer un preview basico en Fase 6 y mejorar despues |
| **Granularidad de roles** | [`02-cms-payload.md`](./02-cms-payload.md) | Si algun cliente necesita mas permisos granulares que superadmin/admin/editor |
| **Rate limiting de API** | [`02-cms-payload.md`](./02-cms-payload.md) | Cuando la API este expuesta publicamente y se necesite proteger |
| **Backup automatico de PostgreSQL** | [`02-cms-payload.md`](./02-cms-payload.md) | Antes de ir a produccion — definir frecuencia y retencion |
| **GraphQL API** | N/A | Payload incluye ambas (REST y GraphQL). Se usa REST por simplicidad. GraphQL disponible si se necesita |

---

## Resumen visual de fases

```
Fase 0: Setup            ████████░░░░░░░░░░░░░░░░░░░░░░  Base del proyecto
Fase 1: Sistema          ░░░░░░░░████████░░░░░░░░░░░░░░  Multi-tenant + Auth + Media
Fase 2: Contenido        ░░░░░░░░░░░░░░░░████████░░░░░░  Colecciones del CMS
Fase 3: Webhooks         ░░░░░░░░░░░░░░░░░░░░░░░░██░░░░  Rebuild automatico
Fase 4: Seed             ░░░░░░░░░░░░░░░░████████████░░  (en paralelo con Fase 2-3)
Fase 5: Pagos            ░░░░░░░░░░░░░░░░░░░░░░░░████░░  Formularios + Stripe
Fase 6: Frontend         ░░░░░░░░░░░░░░░░░░░░░░░░░░████  Integracion Astro
```

### Dependencias entre fases

- Fase 1 depende de Fase 0
- Fase 2 depende de Fase 1 (necesita multi-tenant y media configurados)
- Fase 3 depende de Fase 2 (necesita colecciones para aplicar hooks)
- Fase 4 depende de Fase 2 (necesita las colecciones definidas para cargar datos)
- Fase 5 depende de Fase 1 (necesita multi-tenant y auth, pero es independiente de Fase 2-4)
- Fase 6 depende de Fases 2, 3 y 4 (necesita contenido, webhooks y datos de prueba)

### Recomendacion de inicio

Comenzar con **Fase 0 + Fase 1** en conjunto. Tener Payload corriendo con multi-tenancy y auth es la base sobre la que se construye todo lo demas. Una vez estable, avanzar a **Fase 2** e ir construyendo el **seed (Fase 4)** en paralelo para probar con datos reales conforme se crean las colecciones.
