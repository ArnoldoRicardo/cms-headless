import type { CollectionConfig } from 'payload'
import { publicRead, adminOrAbove } from '../access'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const SiteConfig: CollectionConfig = {
  slug: 'site-config',
  admin: {
    useAsTitle: 'siteName',
    defaultColumns: ['siteName'],
  },
  access: {
    read: publicRead,
    create: adminOrAbove,
    update: adminOrAbove,
    delete: adminOrAbove,
  },
  hooks: {
    afterChange: [triggerRebuild],
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'primaryColor',
      type: 'text',
      label: 'Color primario',
      admin: {
        description: 'Color principal en hex. Ej: #C45A3C',
      },
    },
    {
      name: 'secondaryColor',
      type: 'text',
      label: 'Color secundario',
      admin: {
        description: 'Color secundario en hex. Ej: #2A5C5A',
      },
    },
    {
      name: 'footerText',
      type: 'textarea',
      label: 'Texto del footer',
    },
    {
      name: 'analyticsId',
      type: 'text',
      label: 'Google Analytics ID',
      admin: {
        description: 'ID de Google Analytics (opcional)',
      },
    },
  ],
}
