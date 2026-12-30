module.exports = (err, req, res, next) => {
  console.error(err);
  res.status(err.name === 'ValidationError' ? 400 : 500).json({ error: 'Could not complete the request.' });
};
