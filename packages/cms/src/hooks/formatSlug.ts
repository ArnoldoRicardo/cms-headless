export const formatSlug =
  (fallback: string = 'slug') =>
  (val: string): string => {
    if (!val) return fallback

    return val
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }
