# Payload CMS — Configuración y Estrategia

> Anteriormente: `headless-cms.md`

## Por qué Payload CMS

Se evaluaron tres opciones:

| Criterio | Payload CMS | Keystatic | TinaCMS |
|:---|:---|:---|:---|
| Multi-tenancy | Plugin oficial nativo | No soportado | No soportado |
| Auto-alojado | Sí (open source) | Sí | Cloud (pagado) |
| Schemas TypeScript | Sí | Sí | Sí |
| Base de datos | PostgreSQL / MongoDB | Git-based (archivos) | Git-based |
| API REST/GraphQL | Ambas incluidas | No (solo archivos) | GraphQL |
| Auth y roles | Built-in robusto | No incluido | Básico |
| Extensibilidad (hooks, plugins) | Excelente | Limitada | Moderada |
| Admin UI | Muy buena, personalizable | Buena | Buena |
| Formularios/pagos extensible | Sí (plugin forms + custom) | No | No |

**Payload gana** porque es el único que cubre multi-tenancy + auto-alojado + extensible para el sistema de pagos.

## Versión y Stack

- **Payload CMS 3.x** (última versión estable, basada en Next.js)
- **PostgreSQL 16** como base de datos (con `@payloadcms/db-postgres`)
- **S3/R2** para media (`@payloadcms/storage-s3`)
- **Plugin multi-tenant**: `@payloadcms/plugin-multi-tenant`

> Nota: Payload 3.x usa Next.js como framework. El panel admin y la API corren en el mismo proceso Node.js.

## Multi-Tenancy

### Cómo funciona

El plugin `@payloadcms/plugin-multi-tenant` agrega automáticamente:

1. Una colección `Tenants` con nombre, slug y dominio
2. Un campo `tenant` en todas las colecciones marcadas como multi-tenant
3. Filtrado automático: cada usuario solo ve el contenido de su(s) tenant(s)
4. El contexto del tenant se puede resolver por dominio o por selección manual

### Configuración base

```typescript
// payload.config.ts
import { buildConfig } from 'payload'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

export default buildConfig({
  plugins: [
    multiTenantPlugin({
      tenantCollection: 'tenants',
      // Colecciones que se filtran por tenant:
      collections: ['proyectos', 'productos', 'registros', 'pages', 'convocatorias', 'media'],
    }),
  ],
  // ...
})
```

## Autenticación y Roles

### Roles del sistema

| Rol | Acceso | Uso |
|:---|:---|:---|
| `superadmin` | Todo — todos los tenants, configuración global | Solo Pimineto (nosotros) |
| `admin` | Todo dentro de su tenant | El cliente (ej: persona de Raíz Sur) |
| `editor` | Crear/editar contenido de su tenant, no puede borrar ni configurar | Colaboradores del cliente |

### Access Control

```typescript
// Ejemplo: solo ver contenido de tu tenant
const tenantAccess = ({ req: { user } }) => {
  if (user.role === 'superadmin') return true
  return {
    tenant: { equals: user.tenant }
  }
}
```

### Primer setup por tenant

Cuando se da de alta un nuevo cliente:
1. Superadmin crea el Tenant (nombre, dominio, slug)
2. Superadmin crea un usuario `admin` asignado a ese tenant
3. El cliente accede al panel con sus credenciales y solo ve su contenido

## Contenido: Drafts y Preview

Payload soporta drafts nativamente:

- **Draft**: El contenido se guarda pero no se publica. No dispara webhook de rebuild.
- **Publish**: El contenido se marca como publicado. Dispara webhook → rebuild del sitio estático.
- **Preview**: URL de preview que muestra el draft sin publicar (requiere endpoint en el frontend Astro con `?preview=true&secret=xxx`).

```typescript
// En la colección
{
  versions: {
    drafts: {
      autosave: true, // Guarda automáticamente mientras editas
    },
  },
}
```

## Webhooks de Rebuild

Cuando se publica contenido, Payload necesita avisar al frontend correcto para que se reconstruya.

### Lógica del hook

```typescript
// hooks/triggerRebuild.ts
const triggerRebuild = async ({ doc, req }) => {
  const tenant = await req.payload.findByID({
    collection: 'tenants',
    id: doc.tenant,
  })

  if (tenant.deployWebhookUrl) {
    await fetch(tenant.deployWebhookUrl, { method: 'POST' })
  }
}
```

### Campo en Tenants

La colección `Tenants` debe incluir:

| Campo | Tipo | Notas |
|:---|:---|:---|
| `deployWebhookUrl` | `text` | URL del deploy hook de Vercel/Netlify para este sitio |
| `siteUrl` | `text` | URL pública del sitio (para previews y links) |

## Integración con Frontends Astro

### Content Loader personalizado

En lugar de leer markdown local, Astro consume la API de Payload en build time:

```typescript
// packages/site-raizsur/src/content.config.ts
import { defineCollection } from 'astro:content'

const proyectos = defineCollection({
  loader: async () => {
    const res = await fetch(`${PAYLOAD_API_URL}/api/proyectos`, {
      headers: { Authorization: `Bearer ${API_KEY}` }
    })
    const data = await res.json()
    return data.docs.map(doc => ({
      id: doc.slug,
      ...doc,
    }))
  },
  // schema sigue igual
})
```

### API Keys por Tenant

Cada frontend usa una API key específica de su tenant. Payload filtra automáticamente el contenido por tenant asociado a esa key.

## Desarrollo Local

Para trabajar en el CMS localmente:

```bash
# Desde la raíz del monorepo
docker compose up -d postgres    # Levanta PostgreSQL local
pnpm --filter cms dev            # Levanta Payload en http://localhost:3000

# En otra terminal, para un frontend:
pnpm --filter site-raizsur dev   # http://localhost:4321
```

En desarrollo, el frontend apunta a `http://localhost:3000/api` en lugar del CMS de producción.

### Seed Data

Para no empezar con la base vacía cada vez, se incluye un script de seed:

```bash
pnpm --filter cms seed
```

Carga: 1 tenant de prueba, 1 usuario admin, proyectos de ejemplo.

## Decisiones Tomadas

- [x] CMS: Payload CMS 3.x
- [x] Base de datos: PostgreSQL
- [x] Multi-tenancy: plugin oficial
- [x] Media: S3-compatible (R2 o S3)

## Decisiones Pendientes

- [ ] **Preview mode en Astro**: Implementar endpoint de preview con autenticación
- [ ] **Granularidad de roles**: ¿Basta con superadmin/admin/editor o se necesitan más?
- [ ] **Rate limiting de API**: ¿Limitar requests a la API pública?
- [ ] **Backup strategy**: Dumps automáticos de PostgreSQL — ¿frecuencia? ¿retención?
