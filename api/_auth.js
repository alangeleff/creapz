// api/_auth.js — shared password gate for the paid AI routes (texture, paint, genframe).
// Files starting with "_" are not deployed as routes by Vercel; this is a helper only.
// Uses the same COMMIT_SECRET the builder already asks for when committing, so there is one password.
// The caller sends it in the X-Creapz-Key header (or as `secret` in the JSON body).
const crypto = require('crypto');

function same(a, b) {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// Returns true when the request may continue; otherwise sends the error response and returns false.
module.exports = function allow(req, res, body) {
  const secret = process.env.COMMIT_SECRET;
  if (!secret) { res.status(500).json({ error: 'COMMIT_SECRET not set on the server' }); return false; }
  const given = req.headers['x-creapz-key'] || (body && body.secret);
  if (!same(given, secret)) { res.status(403).json({ error: 'Builder password required' }); return false; }
  return true;
};
