import type { APIRoute } from 'astro'
import { news, notices, articleUrl } from '../data/bulletins'
import { nav } from '../data/school'

export const GET: APIRoute = ({site}) => {
  const paths = [
    ...nav.map(n => n.href), '/notices/', '/portal/', '/calendar/', '/library/', '/credits/',
    ...[...news,...notices].map(articleUrl),
  ]
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + paths.map(path => '<url><loc>' + new URL(path,site).href + '</loc></url>').join('\n')
    + '\n</urlset>',
    { headers:{'Content-Type':'application/xml; charset=utf-8'} },
  )
}
