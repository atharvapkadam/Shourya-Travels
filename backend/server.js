import { ensureGalleryDefaults } from './config/ensureGalleryDefaults.js';
import './config/env.js';
import express      from 'express';
import cors         from 'cors';
import helmet       from 'helmet';
import rateLimit    from 'express-rate-limit';
import path         from 'path';
import Media        from './models/Media.js';
import connectDB    from './config/db.js';
import auth         from './routes/auth.js';
import pub          from './routes/public.js';
import admin        from './routes/admin.js';
import { HttpError } from './utils/async.js';

const app = express();

app.disable('x-powered-by');

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  // Allow inline scripts needed for structured data / analytics
  contentSecurityPolicy: false,
}));

app.use(cors({
  origin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map(x => x.trim()),
}));

app.use(express.json({ limit: '1mb' }));

// Static uploads with long-term caching
app.use('/uploads', express.static(path.resolve('uploads'), { maxAge: '7d' }));

// Uploaded photos, stored in MongoDB and cached by browsers for a year
app.get('/media/:id', async (q, s, next) => {
  try {
    const m = await Media.findById(q.params.id);
    if (!m) return s.sendStatus(404);
    s.set('Cache-Control', 'public, max-age=31536000, immutable').type('image/webp').send(m.data);
  } catch (e) { next(e); }
});

// Rate limit for all API routes
app.use('/api', rateLimit({
  windowMs:        900_000, // 15 minutes
  limit:           300,
  standardHeaders: true,
  legacyHeaders:   false,
}));

// ── Cache-Control middleware for public read-only endpoints ───────────────
// Vehicles and services change infrequently → cache 10 minutes in browser,
// 1 hour in CDN/shared caches. This improves TTFB and Core Web Vitals.
function publicCache(req, res, next) {
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=600');
  next();
}

// Health check
app.get('/api/health', (_q, s) => s.json({ status: 'ok', service: 'Shourya Travels API' }));

// Public cacheable routes (vehicles, services, gallery)
app.use('/api/vehicles', publicCache);
app.use('/api/services', publicCache);
app.use('/api/gallery',  publicCache);

// Routes
app.use('/api/auth',  auth);
app.use('/api',       pub);
app.use('/api/admin', admin);

// ── SEO: Sitemap route (dynamic — serves the XML for crawlers hitting /api/sitemap) ──
app.get('/api/sitemap', (_q, s) => {
  const BASE = process.env.CLIENT_ORIGIN?.split(',')[0]?.trim() || 'https://shourya-travels0933.web.app';
  const now  = new Date().toISOString().split('T')[0];
  s.set('Content-Type', 'application/xml');
  s.set('Cache-Control', 'public, max-age=86400'); // 24h cache
  s.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${BASE}/</loc><lastmod>${now}</lastmod><priority>1.0</priority></url>
  <url><loc>${BASE}/about</loc><lastmod>${now}</lastmod><priority>0.8</priority></url>
  <url><loc>${BASE}/vehicles</loc><lastmod>${now}</lastmod><priority>0.9</priority></url>
  <url><loc>${BASE}/services</loc><lastmod>${now}</lastmod><priority>0.9</priority></url>
  <url><loc>${BASE}/gallery</loc><lastmod>${now}</lastmod><priority>0.7</priority></url>
  <url><loc>${BASE}/contact</loc><lastmod>${now}</lastmod><priority>0.8</priority></url>
</urlset>`);
});

// 404 + Error handler
app.use((_q, _s, next) => next(new HttpError(404, 'Route not found.')));
app.use((e, _q, s, _n) => {
  const status = e.status || (e.name === 'ValidationError' ? 400 : e.name === 'CastError' ? 404 : 500);
  if (status >= 500) console.error(e);
  s.status(status).json({ message: status >= 500 ? 'Something went wrong. Please try again.' : e.message });
});

const port = process.env.PORT || 5000;

connectDB()
  .then(async () => {
    await ensureGalleryDefaults();
    return app.listen(port, () => console.log(`API listening on ${port}`));
  })
  .catch(e => {
    console.error('MongoDB connection failed:', e.message);
    process.exit(1);
  });