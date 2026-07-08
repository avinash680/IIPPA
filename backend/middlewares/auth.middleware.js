const userModel = require('../models/user.model');
const BlacklistToken = require('../models/blacklistToken.model');
const jwt = require('jsonwebtoken');

const getTokenFromRequest = (req) => {
  const authHeader = (req.headers && (req.headers.authorization || req.headers.authorized)) || req.authorization;
  const cookieToken = req.cookies && req.cookies.token;
  const queryToken = req.query && req.query.token;

  let token = null;
  if (authHeader && typeof authHeader === 'string') {
    const parts = authHeader.trim().split(' ');
    if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
      token = parts[1].trim();
    } else {
      token = authHeader.trim();
    }
  }

  return token || cookieToken || queryToken;
};

module.exports.authUser = async (req, res, next) => {
  const token = getTokenFromRequest(req);

  if (!token || token === 'null' || token === 'undefined') {
    return res.status(401).json({ error: 'Authorization required' });
  }

  const jwtPattern = /^[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-=]+$/;
  if (!jwtPattern.test(token)) {
    return res.status(401).json({ error: 'Invalid token format' });
  }

  try {
    const isBlacklisted = await BlacklistToken.findOne({ token });
    if (isBlacklisted) {
      return res.status(401).json({ error: 'Token is blacklisted' });
    }
  } catch (blackErr) {
    console.warn('Blacklist token check failed:', blackErr);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await userModel.findById(decoded._id).select('-password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('Auth verify failed:', err);
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
};