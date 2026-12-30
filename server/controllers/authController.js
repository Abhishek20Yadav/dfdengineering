const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const profile = require('../utils/profile');
const asyncHandler = require('../utils/asyncHandler');

const session = (u) => ({ token: jwt.sign({ id: u.id }, process.env.JWT_SECRET, { expiresIn: '7d' }), user: profile(u) });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string' || password.length < 8)
    return res.status(400).json({ error: 'Enter an email and a password of 8+ characters.' });
  if (await User.exists({ email: email.toLowerCase().trim() }))
    return res.status(409).json({ error: 'Email already registered.' });
  res.json(session(await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) })));
});

exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(req.body.password), user.passwordHash)))
    return res.status(401).json({ error: 'Wrong email or password.' });
  res.json(session(user));
});
