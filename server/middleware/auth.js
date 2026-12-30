const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').slice(7);
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: 'Please sign in.' });
  }
};
