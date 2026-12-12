import { next, rewrite } from '@vercel/functions';

const SUBDOMAIN_HOST = 'phytomem-one.myhealthunbox.com';

export default function proxy(request) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const url = new URL(request.url);

  if (host === SUBDOMAIN_HOST) {
    if (url.pathname.startsWith('/images/phytomem-one/')) {
      return next();
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return rewrite(new URL('/phytomem-one/index.html', request.url));
    }
    return new Response('Not Found', { status: 404 });
  }

  if (url.pathname === '/phytomem-one' || url.pathname.startsWith('/phytomem-one/')) {
    return new Response('Not Found', { status: 404 });
  }

  return next();
}
