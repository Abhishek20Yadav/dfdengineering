const { Schema } = require('mongoose');
const str = (maxlength, d = '') => ({ type: String, trim: true, maxlength, default: d });
const owner = { ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true }, itemId: { type: String, required: true } };
module.exports = { str, owner };
