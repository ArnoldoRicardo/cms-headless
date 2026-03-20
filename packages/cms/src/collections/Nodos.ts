import type { CollectionConfig } from 'payload'
import { publicRead, authenticated, adminOrAbove } from '../access'
import { formatSlug } from '../hooks/formatSlug'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const Nodos: CollectionConfig = {
  slug: 'nodos',
  access: {
    read: publicRead,
    create: authenticated,
    update: authenticated,
    delete: adminOrAbove,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'order'],
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.name && !data.slug) {
          data.slug = formatSlug()(data.name)
        }
        return data
      },
    ],
    afterChange: [triggerRebuild],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nombre',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      admin: {
        description: 'Se genera automáticamente',
      },
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: 'Icono SVG',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 1,
      admin: {
        description: 'Orden de aparición en el sitio',
      },
    },
  ],
}
