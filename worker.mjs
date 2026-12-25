// Only the catalog HTML changes during scheduled sync. All other assets stay static.
const source = 'https://raw.githubusercontent.com/davidzhanghui/easy-series/main/docs/index.html';

async function refresh(request, env) {
  const auth = request.headers.get('Authorization');
  if (!env.EASY_SERIES_REFRESH_KEY || auth !== 'Bearer ' + env.EASY_SERIES_REFRESH_KEY) {
    return new Response(null, { status: 403 });
  }
  const expected = request.headers.get('X-Content-SHA256');
  if (!/^[a-f0-9]{64}$/.test(expected)) return new Response(null, { status: 400 });

  // Never accept an upload or a caller-supplied URL. Only publish main at the expected digest.
  const upstream = await fetch(source + '?sync=' + crypto.randomUUID(), {
    redirect: 'manual', signal: AbortSignal.timeout(15000)
  });
  if (!upstream.ok) return new Response(null, { status: 502 });
  const data = await upstream.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', data);
  const actual = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
  if (expected !== actual) return new Response('Source not ready', { status: 409 });
  await env.HOME.put('index.html', data);
  return new Response(null, { status: 204 });
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/__sync' && request.method === 'POST') return refresh(request, env);
    if (['/', '/index.html'].includes(path) && ['GET', 'HEAD'].includes(request.method)) {
      try {
        const html = await env.HOME.get('index.html', 'arrayBuffer');
        if (html) return new Response(request.method === 'HEAD' ? null : html, {
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Easy-Series-Source': 'kv' }
        });
      } catch (error) {
        console.error('Catalog unavailable, serving bundled homepage', error.message);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
