// Resumes and projects need the same list / save / delete logic
const asyncHandler = require('../utils/asyncHandler');

module.exports = (Model) => ({
  list: asyncHandler(async (req, res) => {
    const docs = await Model.find({ ownerId: req.userId }).sort({ updatedAt: -1 }).limit(30).lean();
    res.json(docs.map((d) => ({ ...d, id: d.itemId, updatedAtMs: +d.updatedAt })));
  }),
  save: asyncHandler(async (req, res) => {
    const { ownerId, itemId, _id, createdAt, updatedAt, ...data } = req.body;
    await Model.findOneAndUpdate({ ownerId: req.userId, itemId: req.params.id }, data,
      { upsert: true, runValidators: true, setDefaultsOnInsert: true });
    res.json({ ok: true });
  }),
  remove: asyncHandler(async (req, res) => {
    await Model.deleteOne({ ownerId: req.userId, itemId: req.params.id });
    res.json({ ok: true });
  })
});
