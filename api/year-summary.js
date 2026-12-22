export default async function handler(request, response) {
  const source = new URL('https://councilhub-backend.oois-cip-official.workers.dev/api/public/year-summary');
  const councilId = typeof request.query.councilId === 'string' ? request.query.councilId.trim() : '';
  if (councilId) source.searchParams.set('councilId', councilId);

  try {
    const upstream = await fetch(source, { headers: { Accept: 'text/plain' } });
    const body = await upstream.text();
    response.status(upstream.status)
      .setHeader('Content-Type', 'text/plain; charset=utf-8')
      .setHeader('Cache-Control', 'no-store, no-cache, max-age=0, must-revalidate')
      .setHeader('CDN-Cache-Control', 'no-store')
      .setHeader('Vercel-CDN-Cache-Control', 'no-store')
      .setHeader('Pragma', 'no-cache')
      .setHeader('Expires', '0')
      .send(body);
  } catch (error) {
    response.status(502).setHeader('Content-Type', 'text/plain; charset=utf-8').send(`Summary source unavailable: ${error.message}`);
  }
}
