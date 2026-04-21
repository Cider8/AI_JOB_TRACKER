require('./config/loadEnv');

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error.middleware');

function requireEnv(name) {
  const v = process.env[name];
  if (!v?.trim()) {
    console.error(`Missing required environment variable: ${name}`);
    console.error('Set it in server/.env');
    process.exit(1);
  }
  return v;
}

requireEnv('MONGO_URI');
requireEnv('JWT_SECRET');

const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
const extraOrigins = (process.env.CLIENT_URL_EXTRA || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const allowedOrigins = new Set([
  clientUrl,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  ...extraOrigins,
]);

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true);
      }
      if (allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      try {
        const u = new URL(origin);
        const local =
          u.hostname === 'localhost' || u.hostname === '127.0.0.1';
        if (local && process.env.NODE_ENV !== 'production') {
          return callback(null, true);
        }
      } catch {
        /* ignore */
      }
      console.warn('[CORS] Blocked origin:', origin, '| Set CLIENT_URL or CLIENT_URL_EXTRA in server/.env');
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/jobs', require('./routes/job.routes'));
app.use('/api/user', require('./routes/user.routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

(async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.error('Database connection error:', err.message);
    process.exit(1);
  }
  const server = app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
  });
  
  server.on('error', (err) => {
    console.error('Server error:', err);
    process.exit(1);
  });
})();

// Keep process alive
process.stdin.resume();
