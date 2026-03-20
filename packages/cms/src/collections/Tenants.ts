import type { CollectionConfig } from 'payload'
import { authenticated, superAdminOnly } from '../access'

export const Tenants: CollectionConfig = {
  slug: 'tenants',
  access: {
    read: authenticated,
    create: superAdminOnly,
    update: superAdminOnly,
    delete: superAdminOnly,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'domain'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Identificador único del tenant. Ej: raiz-sur',
      },
    },
    {
      name: 'domain',
      type: 'text',
      admin: {
        description: 'Dominio del sitio. Ej: raizsur.org',
      },
    },
    {
      name: 'siteUrl',
      type: 'text',
      admin: {
        description: 'URL completa. Ej: https://raizsur.org',
      },
    },
    {
      name: 'deployWebhookUrl',
      type: 'text',
      admin: {
        description: 'URL del webhook de deploy (Vercel/Netlify)',
      },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
