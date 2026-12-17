/**
 * Generates public/sitemap.xml from the content data files.
 *
 * Run with `npm run sitemap` (also runs automatically before `npm run build`).
 *
 * The data files it imports deliberately avoid React and `import.meta.env`, so
 * they can be loaded by plain Node with no bundler.
 */

import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { SITE_URL } from '../src/config/site.js'
import { services } from '../src/data/services.js'
import { projects, demoProjects } from '../src/data/portfolio.js'
import { posts } from '../src/data/blog.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outputPath = resolve(__dirname, '../public/sitemap.xml')

const today = new Date().toISOString().slice(0, 10)

/** @type {{loc:string, lastmod?:string, changefreq:string, priority:string}[]} */
const urls = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/services', changefreq: 'monthly', priority: '0.9' },
  ...services.map((service) => ({
    loc: `/services/${service.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  { loc: '/portfolio', changefreq: 'weekly', priority: '0.9' },
  ...[...projects, ...demoProjects].map((project) => ({
    loc: `/portfolio/${project.slug}`,
    changefreq: 'monthly',
    priority: '0.6',
  })),
  { loc: '/about', changefreq: 'monthly', priority: '0.7' },
  { loc: '/pricing', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  ...posts.map((post) => ({
    loc: `/blog/${post.slug}`,
    lastmod: post.updatedAt || post.publishedAt,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  { loc: '/contact', changefreq: 'monthly', priority: '0.9' },
  // Demo showcase and brand demo websites
  { loc: '/demos', changefreq: 'monthly', priority: '0.8' },
  { loc: '/demos/aurelle', changefreq: 'monthly', priority: '0.6' },
  { loc: '/demos/savora', changefreq: 'monthly', priority: '0.6' },
  { loc: '/demos/estora', changefreq: 'monthly', priority: '0.6' },
  { loc: '/demos/vitalora', changefreq: 'monthly', priority: '0.6' },
  { loc: '/demos/edvanta', changefreq: 'monthly', priority: '0.6' },
  { loc: '/demos/wayora', changefreq: 'monthly', priority: '0.6' },
  { loc: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { loc: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
]

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const body = urls
  .map((entry) => {
    const lines = [`    <loc>${escapeXml(SITE_URL + entry.loc)}</loc>`]
    lines.push(`    <lastmod>${entry.lastmod ?? today}</lastmod>`)
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`)
    lines.push(`    <priority>${entry.priority}</priority>`)
    return `  <url>\n${lines.join('\n')}\n  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, xml, 'utf8')

console.log(`✔ sitemap.xml written with ${urls.length} URLs → ${outputPath}`)
