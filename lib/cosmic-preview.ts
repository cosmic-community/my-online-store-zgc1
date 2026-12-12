import { cookies } from 'next/headers'
import { createBucketClient } from '@cosmicjs/sdk'

export async function getCosmic() {
  const cookieStore = await cookies()
  const previewToken = cookieStore.get('cosmic_preview')?.value

  const config = {
    bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
    readKey: process.env.COSMIC_READ_KEY as string,
    ...(previewToken ? { previewToken } : {}),
  }

  const cosmic = createBucketClient(config)
  return { cosmic, previewToken }
}
