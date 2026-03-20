import type { Block } from 'payload'

export const ResourcesBlock: Block = {
  slug: 'resources',
  interfaceName: 'ResourcesBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'location',
          type: 'text',
        },
        {
          name: 'link',
          type: 'text',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'nodos',
          type: 'text',
        },
      ],
    },
  ],
}
