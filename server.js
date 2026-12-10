// Production server for Heroku: serves the Vite build from ./dist.
import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const app = express();

app.disable('x-powered-by');
app.use(compression());

// Heroku terminates TLS at the router; send plain-http visitors to https.
app.use((req, res, next) => {
  if (process.env.NODE_ENV === 'production' && req.headers['x-forwarded-proto'] === 'http') {
    return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
  }
  next();
});

// Hashed build files can be cached forever; everything else revalidates.
app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(DIST, { maxAge: '1h', index: false }));

app.get('/healthz', (req, res) => res.type('text').send('ok'));

// Single-page app: any other route gets index.html.
app.get('*', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.sendFile(path.join(DIST, 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Mogmas is up on port ${port}`));
