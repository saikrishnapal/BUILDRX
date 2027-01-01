import { toNodeHandler } from 'better-auth/node';
import { auth, googleEnabled } from '../lib/auth.mjs';

const nodeHandler = toNodeHandler(auth);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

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

  return nodeHandler(req, res);
}

export const config = {
  api: {
    bodyParser: false
  }
};
