export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    const [{ toNodeHandler }, { auth, googleEnabled }] = await Promise.all([
      import('better-auth/node'),
      import('../lib/auth.mjs')
    ]);

    // Lightweight endpoint so the frontend knows which providers are configured
    const cleanPath = (req.url || '').split('?')[0];
    if (req.method === 'GET' && cleanPath === '/api/auth/providers') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        emailPassword: true,
        google: googleEnabled
      }));
      return;
    }

    const nodeHandler = toNodeHandler(auth);
    return await nodeHandler(req, res);
  } catch (err) {
    console.error('BuildRx Auth Error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      error: err && err.message ? err.message : 'Auth function error'
    }));
  }
}

export const config = {
  api: {
    bodyParser: false
  }
};
