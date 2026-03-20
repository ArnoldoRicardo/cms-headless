import type { CollectionConfig } from 'payload'
import { publicRead, authenticated, adminOrAbove } from '../access'
import { formatSlug } from '../hooks/formatSlug'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const Convocatorias: CollectionConfig = {
  slug: 'convocatorias',
  access: {
    read: publicRead,
    create: authenticated,
    update: authenticated,
    delete: adminOrAbove,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'convocatoriaStatus', 'deadline'],
    preview: (doc) =>
      doc?.slug
        ? `${process.env.PAYLOAD_PUBLIC_SERVER_URL}/convocatorias/${doc.slug}`
        : null,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.title && !data.slug) {
          data.slug = formatSlug()(data.title)
        }
        return data
      },
    ],
    afterChange: [triggerRebuild],
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'externalLink',
      type: 'text',
      label: 'Enlace externo',
      admin: {
        description: 'URL al PDF o formulario externo',
      },
    },
    {
      name: 'deadline',
      type: 'date',
      label: 'Fecha límite',
    },
    {
      name: 'convocatoriaStatus',
      type: 'select',
      required: true,
      defaultValue: 'abierta',
      options: [
        { label: 'Abierta', value: 'abierta' },
        { label: 'Cerrada', value: 'cerrada' },
        { label: 'Próxima', value: 'proxima' },
      ],
    },
  ],
}
