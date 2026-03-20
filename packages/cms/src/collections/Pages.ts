import type { CollectionConfig } from 'payload'
import { publicRead, authenticated, adminOrAbove } from '../access'
import { formatSlug } from '../hooks/formatSlug'
import { triggerRebuild } from '../hooks/triggerRebuild'
import { HeroBlock, AboutBlock, ContactBlock, ResourcesBlock } from '../blocks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: publicRead,
    create: authenticated,
    update: authenticated,
    delete: adminOrAbove,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'pageType'],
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
      name: 'pageType',
      type: 'select',
      required: true,
      defaultValue: 'hero',
      options: [
        { label: 'Hero', value: 'hero' },
        { label: 'About', value: 'about' },
        { label: 'Contact', value: 'contact' },
        { label: 'Resources', value: 'resources' },
      ],
    },
    {
      name: 'content',
      type: 'blocks',
      blocks: [HeroBlock, AboutBlock, ContactBlock, ResourcesBlock],
    },
  ],
}
