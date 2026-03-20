import type { Block } from 'payload'

export const AboutBlock: Block = {
  slug: 'about',
  interfaceName: 'AboutBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'body',
      type: 'richText',
    },
    {
      name: 'quote',
      type: 'text',
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'personName',
      type: 'text',
    },
    {
      name: 'personRole',
      type: 'text',
    },
    {
      name: 'personBio',
      type: 'textarea',
    },
    {
      name: 'redesAlianzas',
      type: 'textarea',
    },
  ],
}
