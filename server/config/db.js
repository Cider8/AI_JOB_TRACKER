const mongoose = require('mongoose');

/** True if URI still matches the template (not a real Atlas host). */
function isPlaceholderUri(uri) {
  if (!uri?.trim()) return true;
  // Template used `...@cluster.mongodb.net` — real clusters use `cluster0.xxxxx.mongodb.net`
  if (/@cluster\.mongodb\.net(\/|$)/.test(uri)) return true;
  if (/mongodb\+srv:\/\/USER:/i.test(uri)) return true;
  if (/:PASSWORD@/i.test(uri)) return true;
  return false;
}

async function connectDB() {
  const uri = process.env.MONGO_URI;

  // Mock mode for development/testing
  if (process.env.USE_MOCK_DB === 'true') {
    console.log('⚠️  Using MOCK MODE - in-memory database (data will not persist)');
    console.log('📝 To use real MongoDB: Add MONGO_URI to .env and remove USE_MOCK_DB, then restart');
    return;
  }

  if (isPlaceholderUri(uri)) {
    const msg =
      'MONGO_URI still looks like a placeholder. In Atlas: Database → Connect → Drivers, copy the full string and replace USER/PASSWORD in server/.env (URL-encode special chars in the password).\n\nAlternatively, add USE_MOCK_DB=true to .env to test without MongoDB.';
    console.error('\n--- MongoDB ---\n' + msg + '\n');
    const err = new Error(msg);
    err.code = 'MONGO_PLACEHOLDER';
    throw err;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10_000,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('\n--- MongoDB connection failed ---');
    console.error(err.message);
    if (err.code === 'ECONNREFUSED' || err.message?.includes('querySrv')) {
      console.error(
        '\nDNS/network may be blocking Atlas (try another network/VPN off), or the hostname in MONGO_URI is wrong.'
      );
    }
    console.error('\nChecklist:');
    console.error('  1. Atlas → Database → Connect: copy the full mongodb+srv://… string.');
    console.error('  2. Password: URL-encode special characters (@ → %40, #, etc.).');
    console.error('  3. Atlas → Network Access: allow your IP (0.0.0.0/0 while testing).');
    console.error('  4. Host must match your cluster (e.g. cluster0.xxxxx.mongodb.net), not cluster.mongodb.net.');
    console.error('  5. Or add USE_MOCK_DB=true to .env for testing without MongoDB');
    console.error('--------------------------------\n');
    throw err;
  }
}

module.exports = connectDB;
