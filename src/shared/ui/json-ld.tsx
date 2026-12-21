import type { JsonLdNode } from '@/lib/seo/structured-data'

/**
 * Renders one or more JSON-LD nodes into a server-side `<script>` tag.
 * `JSON.stringify` output is HTML-safe except for `<`, which we escape to avoid
 * prematurely closing the script element when strings contain markup.
 */
export function JsonLd({ data }: { readonly data: JsonLdNode | readonly JsonLdNode[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
