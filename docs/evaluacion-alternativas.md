# Evaluación de Alternativas — CMS

> Estado: **Decisión tomada** — Payload CMS 3.x

## Contexto

Se necesita un CMS multi-tenant, self-hosted, extensible y con soporte para pagos, consumido por frontends Astro estáticos. El equipo son devs TypeScript que quieren personalizar y extender el CMS.

## Payload CMS 3.x — Estado actual

| Aspecto | Evaluación |
|:---|:---|
| **Estabilidad** | v3.0 lanzado 2025, producción viable. Recomiendan pinear versiones |
| **Multi-tenant** | Plugin oficial `@payloadcms/plugin-multi-tenant`. BD compartida. Bug conocido en Admin UI (API funciona bien) |
| **Integración Astro** | Excelente — integración oficial documentada |
| **Extensibilidad** | Custom endpoints, hooks, plugins — TypeScript-first |
| **Pagos** | Plugin oficial de Stripe (`@payloadcms/plugin-stripe`) + patrón de adaptadores |
| **Recursos VPS** | Funciona con 2 vCPU / 4GB RAM. Mínimo viable: 1 vCPU / 2GB |
| **Overhead Next.js** | Reducido en v3 (de 88 a 27 dependencias). GraphQL solo se inicializa si se usa |
| **Comunidad** | Activa en Discord, equipo core responsivo, ecosistema creciente |

### Pain points reportados

- Docs pueden quedar atrás por velocidad de updates
- Dev server puede ser lento (hot reload)
- Componentes custom del admin navegan la frontera server/client de Next.js
- S3 adapter reporta lentitud con muchos archivos (issue #12366)
- Setup más complejo de lo esperado para algunos devs

## Alternativas evaluadas

| CMS | Multi-tenant | Self-hosted | TypeScript | Extensibilidad | Veredicto |
|:---|:---|:---|:---|:---|:---|
| **Directus** | Schema-level (documentado) | Sí | Parcial (Vue admin) | Buena | **Segunda opción viable**. Mejor admin UI pero menos dev-friendly |
| **Strapi v5** | No nativo (plugin community) | Sí | Parcial | Muy buena | Memory hungry (4+ GB), estabilidad cuestionada |
| **KeystoneJS** | No | Sí | Sí | Moderada | Sin multi-tenant, ecosistema más pequeño |
| **Sanity** | N/A | No (cloud-only) | Sí | Buena | Descartado: vendor lock-in |
| **Ghost** | No | Sí | No | Limitada | Diseñado para blogs, no para esto |
| **DIY (Hono+Drizzle)** | A medida | Sí | Sí | Total | 3-6 meses para MVP, admin UI es el cuello de botella |

## Directus como alternativa real

La única alternativa seria. Comparación directa:

| Criterio | Payload | Directus |
|:---|:---|:---|
| DX para devs TypeScript | Excelente (code-first) | Buena (GUI-first) |
| Admin UI para no-técnicos | Buena | Mejor |
| Performance (benchmarks) | 3x más rápido que Directus | Más lento |
| Multi-tenant | Plugin oficial | Documentado pero manual |
| Pagos integración | Plugin Stripe oficial | Custom (más trabajo) |
| Astro integración | Oficial, documentada | Genérica (REST API) |
| Extensibilidad code-first | Superior | Buena |

## Requisitos mapeados contra Payload

Todos los requisitos técnicos del proyecto se cubren:

- Schemas complejos (arrays, blocks, relationships, JSON, rich text, uploads)
- Multi-tenant con filtrado automático
- Custom endpoints (POST /api/registros, webhooks de pagos)
- Hooks (afterChange para rebuild webhooks, payment notifications)
- RBAC (superadmin/admin/editor con filtrado por tenant)
- Media en S3/R2 organizado por tenant
- Draft/publish con autosave
- REST API para consumo desde Astro en build time
- Localización nativa (para futuro)

## Decisión

**Payload CMS 3.x** por ser el único CMS que cubre multi-tenant + pagos + extensibilidad + self-hosted en un solo paquete.

### Precauciones a tomar

1. **Pinear versiones exactas** en `package.json` — Payload se actualiza muy frecuente
2. **VPS con 4GB RAM mínimo** para builds + runtime cómodo
3. **Admin UI tiene bug con multi-tenant** — funciona bien por API, solo afecta el panel
4. **Probar S3 adapter temprano** si se van a manejar muchos archivos
