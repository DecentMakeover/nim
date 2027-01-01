import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Serve the standalone demo without the podcast layout or analytics.
export const dynamic = 'force-static'

export async function GET() {
  const html = await readFile(
    join(process.cwd(), 'app/demo/sree-vikash/album.html'),
    'utf8',
  )

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
    },
  })
}
