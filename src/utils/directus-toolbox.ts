/**
 * Inspiré du repo de démo directus / astro
 * https://github.com/directus/examples/tree/main/astro
 */

import { Directus } from '@directus/sdk'
import type { MyCollections } from '../types/my-collections'

export const getDirectusClient = async () => {
  const directus = new Directus<MyCollections>(import.meta.env.PUBLIC_DIRECTUS_URL)

  const currentToken = await directus.auth.token

  if (currentToken) return directus

  if (import.meta.env.DIRECTUS_EMAIL && import.meta.env.DIRECTUS_PASSWORD) {
    await directus.auth.login({
      email: import.meta.env.DIRECTUS_EMAIL,
      password: import.meta.env.DIRECTUS_PASSWORD
    })
  } else if (import.meta.env.DIRECTUS_STATIC_TOKEN) {
    await directus.auth.static(import.meta.env.DIRECTUS_STATIC_TOKEN)
  }

  return directus
}

export function getAssetURL(id: string) {
  if (!id) return null
  return `${import.meta.env.PUBLIC_DIRECTUS_URL}/assets/${id}`
}
