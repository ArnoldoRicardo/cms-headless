import type { CollectionConfig } from 'payload'
import { publicRead, authenticated, adminOrAbove } from '../access'
import { formatSlug } from '../hooks/formatSlug'
import { triggerRebuild } from '../hooks/triggerRebuild'

export const Proyectos: CollectionConfig = {
  slug: 'proyectos',
  access: {
    read: publicRead,
    create: authenticated,
    update: authenticated,
    delete: adminOrAbove,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'projectStatus', 'location', 'year'],
    preview: (doc) =>
      doc?.slug
        ? `${process.env.PAYLOAD_PUBLIC_SERVER_URL}/proyectos/${doc.slug}`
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
      admin: {
        description: 'Se genera automáticamente desde el título. Editar con cuidado.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descripción corta',
      admin: {
        description: 'Resumen para tarjetas y SEO',
      },
    },
    {
      name: 'longDescription',
      type: 'textarea',
      label: 'Descripción extendida',
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'year',
      type: 'text',
      label: 'Año(s)',
      admin: {
        description: 'Ej: "2025" o "2016-2019"',
      },
    },
    {
      name: 'projectStatus',
      type: 'select',
      required: true,
      defaultValue: 'activo',
      options: [
        { label: 'Activo', value: 'activo' },
        { label: 'En desarrollo', value: 'en-desarrollo' },
        { label: 'Finalizado', value: 'finalizado' },
        { label: 'En reactivación', value: 'en-reactivacion' },
        { label: 'Fase inicial', value: 'fase-inicial' },
      ],
    },
    {
      name: 'nodos',
      type: 'relationship',
      relationTo: 'nodos',
      hasMany: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen principal',
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Galería de imágenes',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'link',
      type: 'text',
      label: 'Enlace externo',
      admin: {
        description: 'URL a sitio externo del proyecto (opcional)',
      },
    },
    {
      name: 'queBusca',
      type: 'array',
      label: '¿Qué busca?',
      fields: [
        {
          name: 'item',
          type: 'text',
        },
      ],
    },
    {
      name: 'queActiva',
      type: 'array',
      label: '¿Qué activa?',
      fields: [
        {
          name: 'item',
          type: 'text',
        },
      ],
    },
    {
      name: 'textoNarrativo',
      type: 'richText',
      label: 'Texto narrativo',
      admin: {
        description: 'Texto principal del proyecto con formato rico',
      },
    },
    {
      name: 'recursosVinculados',
      type: 'array',
      label: 'Recursos vinculados',
      fields: [
        {
          name: 'item',
          type: 'text',
        },
      ],
    },
    {
      name: 'aliadas',
      type: 'textarea',
      label: 'Aliados',
      admin: {
        description: 'Organizaciones o instituciones aliadas',
      },
    },
    {
      name: 'llamadoFinal',
      type: 'textarea',
      label: 'Llamado final',
      admin: {
        description: 'CTA o llamado a la acción al final de la página',
      },
    },
  ],
}
