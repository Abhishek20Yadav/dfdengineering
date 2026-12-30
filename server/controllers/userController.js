const User = require('../models/User');
const profile = require('../utils/profile');
const asyncHandler = require('../utils/asyncHandler');

exports.getMe = asyncHandler(async (req, res) => {
  const u = await User.findById(req.userId);
  if (!u) return res.status(401).json({ error: 'Account not found.' });
  res.json(profile(u));
});

exports.updateMe = asyncHandler(async (req, res) => {
  const patch = { isNew_: false };
  for (const k of ['name', 'year', 'targetRole', 'completedMilestones'])
    if (req.body[k] !== undefined) patch[k] = req.body[k];
  res.json(profile(await User.findByIdAndUpdate(req.userId, patch, { new: true, runValidators: true })));
});
