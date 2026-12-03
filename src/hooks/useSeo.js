import { useEffect } from 'react'
import { SITE } from '../config/site.js'
import { absoluteUrl, normalizePath, pageTitle } from '../config/seo.js'

/**
 * A tiny, dependency-free head manager.
 *
 * Every tag it touches is marked `data-seo-managed` so it can be replaced
 * safely. Tags are updated rather than removed on unmount, which avoids the
 * classic race where an outgoing page's cleanup deletes the incoming page's
 * tags during a route transition.
 */

const MANAGED = 'data-seo-managed'

function upsertMeta(key, content, attr = 'name') {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
  el.setAttribute(MANAGED, '')
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
  el.setAttribute(MANAGED, '')
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
  el.setAttribute(MANAGED, '')
}

/**
 * Writes each schema object as its own `<script>` element.
 *
 * Google recommends one top-level JSON-LD object per script tag rather than
 * an array, so we namespace the ids by index and clear any leftovers from a
 * previous page that had more schemas.
 */
function writeJsonLdSet(prefix, schemas = []) {
  const list = Array.isArray(schemas) ? schemas : [schemas]

  list.forEach((schema, index) => {
    if (!schema) return
    upsertJsonLd(`${prefix}-${index}`, schema)
  })

  // Remove stale scripts left over from a page with more schemas.
  document.querySelectorAll(`script[id^="${prefix}-"]`).forEach((el) => {
    const index = Number(el.id.split('-').pop())
    if (!Number.isFinite(index) || index >= list.length) {
      el.remove()
    }
  })
}

function upsertRobots(noindex) {
  upsertMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
}

/**
 * @param {object} options
 * @param {string} options.title         Page title. The site name is appended
 *                                       automatically unless already present.
 * @param {string} [options.description] Meta description.
 * @param {string} [options.canonical]   Root-relative path or absolute URL.
 * @param {string} [options.image]       Social preview image path.
 * @param {'website'|'article'|'profile'} [options.type] Open Graph type.
 * @param {boolean} [options.noindex]    Exclude the page from search engines.
 * @param {object[]} [options.jsonLd]    Structured data objects for this page.
 */
export function useSeo({
  title,
  description,
  canonical,
  image,
  type = 'website',
  noindex = false,
  jsonLd = [],
} = {}) {
  useEffect(() => {
    const fullTitle = pageTitle(title)
    const desc = description || SITE.description
    const path = normalizePath(canonical || window.location.pathname)
    const canonicalUrl = absoluteUrl(path)
    const imageUrl = absoluteUrl(image || SITE.ogImage)

    document.title = fullTitle

    upsertMeta('description', desc)
    upsertRobots(noindex)

    upsertLink('canonical', canonicalUrl)

    upsertMeta('og:type', type, 'property')
    upsertMeta('og:site_name', SITE.name, 'property')
    upsertMeta('og:title', fullTitle, 'property')
    upsertMeta('og:description', desc, 'property')
    upsertMeta('og:url', canonicalUrl, 'property')
    upsertMeta('og:image', imageUrl, 'property')
    upsertMeta('og:image:alt', SITE.ogImageAlt, 'property')
    upsertMeta('og:locale', SITE.locale, 'property')

    upsertMeta('twitter:card', 'summary_large_image')
    upsertMeta('twitter:title', fullTitle)
    upsertMeta('twitter:description', desc)
    upsertMeta('twitter:image', imageUrl)
    upsertMeta('twitter:image:alt', SITE.ogImageAlt)

    if (jsonLd.length) writeJsonLdSet('ld-page', jsonLd)
    else writeJsonLdSet('ld-page', [])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, canonical, image, type, noindex, JSON.stringify(jsonLd)])
}

/**
 * Site-wide structured data. Mounted once from the layout so every page
 * inherits the Organization + WebSite graph.
 */
export function useSiteJsonLd(schemas = []) {
  useEffect(() => {
    if (!schemas.length) return
    writeJsonLdSet('ld-site', schemas)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(schemas)])
}
