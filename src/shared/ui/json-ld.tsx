import type { JsonLdNode } from '@/lib/seo/structured-data'

/**
 * Renders one or more JSON-LD nodes into a server-side `<script>` tag.
 * `JSON.stringify` output is HTML-safe except for the characters below, which we
 * escape so the payload can never break out of the script element (or the JS
 * parser) even if a string later contains markup or line separators.
 */
export function JsonLd({ data }: { readonly data: JsonLdNode | readonly JsonLdNode[] }) {
  const json = JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
