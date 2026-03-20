import type { CollectionAfterChangeHook } from 'payload'

export const triggerRebuild: CollectionAfterChangeHook = async ({
  doc,
  req,
  operation,
}) => {
  if (operation === 'create' || operation === 'update') {
    if (doc._status === 'draft') {
      req.payload.logger.info(
        `Skipping rebuild for draft: ${doc.id}`
      )
      return doc
    }
  }

  const tenantId = (doc as { tenant?: string | { id: string } }).tenant
  if (!tenantId) {
    req.payload.logger.info(
      `No tenant found for doc ${doc.id}, skipping rebuild`
    )
    return doc
  }

  const tenantIdStr = typeof tenantId === 'object' ? tenantId.id : tenantId

  try {
    const tenant = await req.payload.findByID({
      collection: 'tenants',
      id: tenantIdStr,
    })

    if (tenant?.deployWebhookUrl) {
      await fetch(tenant.deployWebhookUrl, { method: 'POST' })
      req.payload.logger.info(
        `Rebuild triggered for tenant: ${(tenant as { slug?: string }).slug || tenantIdStr}`
      )
    } else {
      req.payload.logger.info(
        `No deploy webhook configured for tenant: ${tenantIdStr}`
      )
    }
  } catch (error) {
    req.payload.logger.error(
      `Failed to trigger rebuild for tenant: ${tenantIdStr}`,
      error
    )
  }

  return doc
}
