import type { CollectionConfig } from 'payload'
import { superAdminOnly, adminOrAbove } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  access: {
    read: adminOrAbove,
    create: superAdminOnly,
    update: adminOrAbove,
    delete: superAdminOnly,
    admin: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Super Admin', value: 'superadmin' },
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: {
        update: ({ req: { user } }) => {
          if (user?.role === 'superadmin') return true
          return false
        },
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ req: { user }, data }) => {
        if (user && user.role !== 'superadmin' && data.role === 'superadmin') {
          throw new Error('Only superadmin can create superadmin users')
        }
        return data
      },
    ],
  },
}
